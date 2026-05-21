const { query } = require('../config/database');
const { success, fail } = require('../utils/httpResponses');
const {
  isValidEmail,
  isNonEmptyString,
  toBoolean
} = require('../utils/validators');

function validateRegisterBody(body) {
  const errors = [];

  if (!isNonEmptyString(body.fullName)) {
    errors.push('El nombre completo es obligatorio.');
  }

  if (!isValidEmail(body.email)) {
    errors.push('El correo electronico no tiene un formato valido.');
  }

  return errors;
}

async function registerUser(req, res, next) {
  try {
    const errors = validateRegisterBody(req.body);

    if (errors.length > 0) {
      return fail(res, 400, 'Revisa los datos del registro.', errors);
    }

    const fullName = req.body.fullName.trim();
    const email = req.body.email.trim().toLowerCase();
    const country = req.body.country ? req.body.country.trim() : null;
    const preferredPlatform = req.body.preferredPlatform
      ? req.body.preferredPlatform.trim()
      : 'PC';
    const wantsNews = toBoolean(req.body.wantsNews, true);
    const wantsEarlyAccess = toBoolean(req.body.wantsEarlyAccess, false);
    const wantsToDonate = toBoolean(req.body.wantsToDonate, false);

    const result = await query(
      `INSERT INTO users
        (full_name, email, country, preferred_platform, wants_news, wants_early_access, wants_to_donate)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        fullName,
        email,
        country,
        preferredPlatform,
        wantsNews,
        wantsEarlyAccess,
        wantsToDonate
      ]
    );

    return success(res, 201, 'Usuario registrado correctamente.', {
      id: result.insertId,
      fullName,
      email,
      nextOptions: [
        'Ver plataformas disponibles o planeadas.',
        'Revisar beneficios de early access.',
        'Apoyar el desarrollo de Away mediante donacion.'
      ]
    });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return fail(res, 409, 'Este correo ya esta registrado.');
    }

    return next(error);
  }
}

module.exports = {
  registerUser
};
