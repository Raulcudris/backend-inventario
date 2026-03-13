const successResponse = (res, data = null, message = 'OK', status = 200) => {
  return res.status(status).json({
    ok: true,
    message,
    data
  });
};

const errorResponse = (res, message = 'Error interno del servidor', status = 500, error = null) => {
  return res.status(status).json({
    ok: false,
    message,
    error
  });
};

module.exports = {
  successResponse,
  errorResponse
};