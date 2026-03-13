const { pool } = require('../config/db');
const { successResponse, errorResponse } = require('../utils/response');

const getMovimientos = async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT
        m.*,
        p.nombre AS producto,
        u.nombre AS usuario
      FROM movimientos_inventario m
      INNER JOIN productos p ON m.id_producto = p.id_producto
      INNER JOIN usuarios u ON m.id_usuario = u.id_usuario
      ORDER BY m.id_movimiento DESC
    `);

    return successResponse(res, rows, 'Movimientos obtenidos');
  } catch (error) {
    return errorResponse(res, 'Error obteniendo movimientos');
  }
};

module.exports = {
  getMovimientos
};