function success(res, statusCode, message, data = null) {
  return res.status(statusCode).json({
    ok: true,
    message,
    data
  });
}

function fail(res, statusCode, message, errors = null) {
  return res.status(statusCode).json({
    ok: false,
    message,
    errors
  });
}

module.exports = {
  success,
  fail
};
