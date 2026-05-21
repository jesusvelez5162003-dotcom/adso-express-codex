const config = require('../config/env');
const { query } = require('../config/database');
const { success, fail } = require('../utils/httpResponses');
const { signJwt } = require('../utils/jwt');
const { verifyPassword } = require('../utils/password');
const {
  isValidEmail,
  isNonEmptyString,
  toBoolean
} = require('../utils/validators');

async function login(req, res, next) {
  try {
    const { email, password } = req.body;

    if (!isValidEmail(email) || !isNonEmptyString(password)) {
      return fail(res, 400, 'Correo y contrasena son obligatorios.');
    }

    const admins = await query('SELECT * FROM admins WHERE email = ? LIMIT 1', [
      email.trim().toLowerCase()
    ]);
    const admin = admins[0];

    if (!admin || !verifyPassword(password, admin.password_hash)) {
      return fail(res, 401, 'Credenciales de administrador incorrectas.');
    }

    const token = signJwt(
      {
        id: admin.id,
        name: admin.name,
        email: admin.email,
        role: admin.role
      },
      config.jwtSecret,
      config.jwtExpiresInSeconds
    );

    return success(res, 200, 'Inicio de sesion exitoso.', {
      token,
      admin: {
        id: admin.id,
        name: admin.name,
        email: admin.email,
        role: admin.role
      }
    });
  } catch (error) {
    return next(error);
  }
}

async function listUsers(req, res, next) {
  try {
    const search = req.query.search ? `%${req.query.search.trim()}%` : null;
    const status = req.query.status ? req.query.status.trim() : null;

    let sql = 'SELECT * FROM users WHERE 1 = 1';
    const params = [];

    if (search) {
      sql += ' AND (full_name LIKE ? OR email LIKE ? OR country LIKE ?)';
      params.push(search, search, search);
    }

    if (status) {
      sql += ' AND status = ?';
      params.push(status);
    }

    sql += ' ORDER BY created_at DESC';

    const users = await query(sql, params);
    return success(res, 200, 'Usuarios registrados.', users);
  } catch (error) {
    return next(error);
  }
}

async function getUserById(req, res, next) {
  try {
    const users = await query('SELECT * FROM users WHERE id = ? LIMIT 1', [
      req.params.id
    ]);

    if (!users[0]) {
      return fail(res, 404, 'Usuario no encontrado.');
    }

    return success(res, 200, 'Detalle del usuario.', users[0]);
  } catch (error) {
    return next(error);
  }
}

async function updateUser(req, res, next) {
  try {
    const users = await query('SELECT id FROM users WHERE id = ? LIMIT 1', [
      req.params.id
    ]);

    if (!users[0]) {
      return fail(res, 404, 'Usuario no encontrado.');
    }

    const updates = [];
    const params = [];

    if (req.body.fullName !== undefined) {
      if (!isNonEmptyString(req.body.fullName)) {
        return fail(res, 400, 'El nombre completo no puede estar vacio.');
      }
      updates.push('full_name = ?');
      params.push(req.body.fullName.trim());
    }

    if (req.body.email !== undefined) {
      if (!isValidEmail(req.body.email)) {
        return fail(res, 400, 'El correo electronico no tiene un formato valido.');
      }
      updates.push('email = ?');
      params.push(req.body.email.trim().toLowerCase());
    }

    if (req.body.country !== undefined) {
      updates.push('country = ?');
      params.push(req.body.country ? req.body.country.trim() : null);
    }

    if (req.body.preferredPlatform !== undefined) {
      updates.push('preferred_platform = ?');
      params.push(req.body.preferredPlatform ? req.body.preferredPlatform.trim() : null);
    }

    if (req.body.wantsNews !== undefined) {
      updates.push('wants_news = ?');
      params.push(toBoolean(req.body.wantsNews));
    }

    if (req.body.wantsEarlyAccess !== undefined) {
      updates.push('wants_early_access = ?');
      params.push(toBoolean(req.body.wantsEarlyAccess));
    }

    if (req.body.wantsToDonate !== undefined) {
      updates.push('wants_to_donate = ?');
      params.push(toBoolean(req.body.wantsToDonate));
    }

    if (req.body.status !== undefined) {
      updates.push('status = ?');
      params.push(req.body.status);
    }

    if (req.body.notes !== undefined) {
      updates.push('notes = ?');
      params.push(req.body.notes || null);
    }

    if (updates.length === 0) {
      return fail(res, 400, 'No enviaste datos para actualizar.');
    }

    params.push(req.params.id);

    await query(`UPDATE users SET ${updates.join(', ')} WHERE id = ?`, params);

    const updatedUsers = await query('SELECT * FROM users WHERE id = ? LIMIT 1', [
      req.params.id
    ]);

    return success(res, 200, 'Usuario actualizado correctamente.', updatedUsers[0]);
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return fail(res, 409, 'El correo enviado ya esta registrado por otro usuario.');
    }

    return next(error);
  }
}

async function deleteUser(req, res, next) {
  try {
    const result = await query('DELETE FROM users WHERE id = ?', [req.params.id]);

    if (result.affectedRows === 0) {
      return fail(res, 404, 'Usuario no encontrado.');
    }

    return success(res, 200, 'Usuario eliminado correctamente.');
  } catch (error) {
    return next(error);
  }
}

async function createMessageForUser(req, res, next) {
  try {
    if (!isNonEmptyString(req.body.subject) || !isNonEmptyString(req.body.body)) {
      return fail(res, 400, 'El asunto y el mensaje son obligatorios.');
    }

    const users = await query('SELECT id FROM users WHERE id = ? LIMIT 1', [
      req.params.id
    ]);

    if (!users[0]) {
      return fail(res, 404, 'Usuario no encontrado.');
    }

    const result = await query(
      `INSERT INTO messages
        (user_id, admin_id, subject, body, message_type, audience, recipient_count)
       VALUES (?, ?, ?, ?, 'individual', 'single_user', 1)`,
      [
        req.params.id,
        req.admin.id,
        req.body.subject.trim(),
        req.body.body.trim()
      ]
    );

    return success(res, 201, 'Mensaje guardado para el usuario.', {
      id: result.insertId
    });
  } catch (error) {
    return next(error);
  }
}

function getAudienceWhere(audience) {
  if (audience === 'newsletter_subscribers') {
    return 'WHERE wants_news = 1';
  }

  if (audience === 'early_access_interested') {
    return 'WHERE wants_early_access = 1';
  }

  return '';
}

async function createBulkMessage(req, res, next) {
  try {
    if (!isNonEmptyString(req.body.subject) || !isNonEmptyString(req.body.body)) {
      return fail(res, 400, 'El asunto y el mensaje son obligatorios.');
    }

    const allowedAudiences = [
      'all_users',
      'newsletter_subscribers',
      'early_access_interested'
    ];
    const audience = allowedAudiences.includes(req.body.audience)
      ? req.body.audience
      : 'all_users';
    const where = getAudienceWhere(audience);
    const countRows = await query(`SELECT COUNT(*) AS total FROM users ${where}`);
    const recipientCount = countRows[0].total;

    const result = await query(
      `INSERT INTO messages
        (user_id, admin_id, subject, body, message_type, audience, recipient_count)
       VALUES (NULL, ?, ?, ?, 'bulk', ?, ?)`,
      [
        req.admin.id,
        req.body.subject.trim(),
        req.body.body.trim(),
        audience,
        recipientCount
      ]
    );

    return success(res, 201, 'Mensaje masivo guardado correctamente.', {
      id: result.insertId,
      audience,
      recipientCount
    });
  } catch (error) {
    return next(error);
  }
}

async function listMessages(req, res, next) {
  try {
    const messages = await query(
      `SELECT
        messages.*,
        users.full_name AS user_name,
        users.email AS user_email,
        admins.name AS admin_name
       FROM messages
       LEFT JOIN users ON messages.user_id = users.id
       LEFT JOIN admins ON messages.admin_id = admins.id
       ORDER BY messages.created_at DESC`
    );

    return success(res, 200, 'Mensajes guardados.', messages);
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  login,
  listUsers,
  getUserById,
  updateUser,
  deleteUser,
  createMessageForUser,
  createBulkMessage,
  listMessages
};
