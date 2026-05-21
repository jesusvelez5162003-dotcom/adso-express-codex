const { fail } = require('../utils/httpResponses');

function notFound(req, res) {
  return fail(res, 404, 'Ruta no encontrada.');
}

function errorHandler(error, req, res, next) {
  console.error(error);

  if (error && error.code === 'ER_DUP_ENTRY') {
    return fail(res, 409, 'Ya existe un registro con esa informacion.');
  }

  if (error && error.code === 'ER_ACCESS_DENIED_ERROR') {
    return fail(
      res,
      500,
      'MySQL rechazo el usuario o la contrasena. Revisa DB_USER y DB_PASSWORD en el archivo .env.'
    );
  }

  if (error && error.code === 'ER_BAD_DB_ERROR') {
    return fail(
      res,
      500,
      'La base de datos configurada no existe. Importa database/schema.sql en phpMyAdmin.'
    );
  }

  if (error && error.code === 'ER_NO_SUCH_TABLE') {
    return fail(
      res,
      500,
      'Falta una tabla en MySQL. Importa nuevamente database/schema.sql en phpMyAdmin.'
    );
  }

  return fail(res, 500, 'Ocurrio un error interno en el servidor.');
}

module.exports = {
  notFound,
  errorHandler
};
