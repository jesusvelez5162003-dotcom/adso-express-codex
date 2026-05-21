const config = require('../config/env');
const { verifyJwt } = require('../utils/jwt');
const { fail } = require('../utils/httpResponses');

function authenticateAdmin(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return fail(res, 401, 'Debes enviar un token de administrador.');
  }

  const token = authHeader.replace('Bearer ', '').trim();

  try {
    req.admin = verifyJwt(token, config.jwtSecret);
    return next();
  } catch (error) {
    return fail(res, 401, error.message);
  }
}

module.exports = {
  authenticateAdmin
};
