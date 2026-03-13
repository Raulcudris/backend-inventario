const { pool } = require('../config/db');
const { registrarCompra } = require('../services/compras.service');
const { successResponse, errorResponse } = require('../utils/response');

const getCompras = async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT
        c.*,
        p.nombre AS proveedor,
        u.nombre AS usuario
      FROM compras c
      INNER JOIN proveedores p ON c.id_proveedor = p.id_proveedor
      INNER JOIN usuarios u ON c.id_usuario = u.id_usuario
      ORDER BY c.id_compra DESC
    `);

    return successResponse(res, rows, 'Compras obtenidas');
  } catch (error) {
    return errorResponse(res, 'Error obteniendo compras');
  }
};

const getCompraById = async (req, res) => {
  try {
    const [compras] = await pool.query('SELECT * FROM compras WHERE id_compra = ?', [req.params.id]);

    if (!compras.length) {
      return errorResponse(res, 'Compra no encontrada', 404);
    }

    const [detalles] = await pool.query(`
      SELECT
        cd.*,
        p.nombre AS producto
      FROM compra_detalle cd
      INNER JOIN productos p ON cd.id_producto = p.id_producto
      WHERE cd.id_compra = ?
    `, [req.params.id]);

    return successResponse(res, { ...compras[0], detalles }, 'Compra obtenida');
  } catch (error) {
    return errorResponse(res, 'Error obteniendo compra');
  }
};

const createCompra = async (req, res) => {
  try {
    const result = await registrarCompra(req.body);
    return successResponse(res, result, 'Compra registrada correctamente', 201);
  } catch (error) {
    return errorResponse(res, 'Error registrando compra');
  }
};

module.exports = {
  getCompras,
  getCompraById,
  createCompra
};