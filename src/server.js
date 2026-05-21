const app = require('./app');
const config = require('./config/env');
const { testConnection } = require('./config/database');

async function startServer() {
  try {
    await testConnection();
    console.log('Conexion a MySQL correcta.');
  } catch (error) {
    console.warn('No se pudo conectar a MySQL. Verifica XAMPP y el archivo .env.');
    console.warn(error.message);
  }

  app.listen(config.port, () => {
    console.log(`Servidor de Away escuchando en http://localhost:${config.port}`);
  });
}

startServer();
