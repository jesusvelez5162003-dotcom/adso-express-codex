const { query, pool } = require('../src/config/database');
const { hashPassword } = require('../src/utils/password');

async function createAdmin() {
  const [, , nameArg, emailArg, passwordArg] = process.argv;
  const name = nameArg || 'Administrador Away';
  const email = (emailArg || 'admin@away.local').trim().toLowerCase();
  const password = passwordArg || 'Admin123*';
  const passwordHash = hashPassword(password);

  await query(
    `INSERT INTO admins (name, email, password_hash, role)
     VALUES (?, ?, ?, 'super_admin')
     ON DUPLICATE KEY UPDATE
       name = VALUES(name),
       password_hash = VALUES(password_hash),
       role = VALUES(role)`,
    [name, email, passwordHash]
  );

  console.log('Administrador creado o actualizado correctamente.');
  console.log(`Correo: ${email}`);
  console.log(`Contrasena: ${password}`);
  await pool.end();
}

createAdmin().catch(async (error) => {
  console.error('No se pudo crear el administrador.');
  console.error(error.message);
  await pool.end();
  process.exit(1);
});
