const { pool } = require('../config/db');
const { registrarVenta } = require('../services/ventas.service');
const { successResponse, errorResponse } = require('../utils/response');

const getVentas = async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT
        v.*,
        c.nombre AS cliente,
        u.nombre AS usuario
      FROM ventas v
      LEFT JOIN clientes c ON v.id_cliente = c.id_cliente
      INNER JOIN usuarios u ON v.id_usuario = u.id_usuario
      ORDER BY v.id_venta DESC
    `);

    return successResponse(res, rows, 'Ventas obtenidas');
  } catch (error) {
    return errorResponse(res, 'Error obteniendo ventas');
  }
};

const getVentaById = async (req, res) => {
  try {
    const [ventas] = await pool.query('SELECT * FROM ventas WHERE id_venta = ?', [req.params.id]);

    if (!ventas.length) {
      return errorResponse(res, 'Venta no encontrada', 404);
    }

    const [detalles] = await pool.query(`
      SELECT
        vd.*,
        p.nombre AS producto
      FROM venta_detalle vd
      INNER JOIN productos p ON vd.id_producto = p.id_producto
      WHERE vd.id_venta = ?
    `, [req.params.id]);

    return successResponse(res, { ...ventas[0], detalles }, 'Venta obtenida');
  } catch (error) {
    return errorResponse(res, 'Error obteniendo venta');
  }
};

const createVenta = async (req, res) => {
  try {
    const result = await registrarVenta(req.body);
    return successResponse(res, result, 'Venta registrada correctamente', 201);
  } catch (error) {
    return errorResponse(res, error.message || 'Error registrando venta');
  }
};

module.exports = {
  getVentas,
  getVentaById,
  createVenta
};