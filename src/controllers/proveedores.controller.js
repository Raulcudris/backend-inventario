const { pool } = require('../config/db');
const { successResponse, errorResponse } = require('../utils/response');

const getProveedores = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM proveedores ORDER BY id_proveedor DESC');
    return successResponse(res, rows, 'Proveedores obtenidos');
  } catch (error) {
    return errorResponse(res, 'Error obteniendo proveedores');
  }
};

const getProveedorById = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM proveedores WHERE id_proveedor = ?', [req.params.id]);

    if (!rows.length) {
      return errorResponse(res, 'Proveedor no encontrado', 404);
    }

    return successResponse(res, rows[0], 'Proveedor obtenido');
  } catch (error) {
    return errorResponse(res, 'Error obteniendo proveedor');
  }
};

const createProveedor = async (req, res) => {
  try {
    const { nombre, nit, telefono, correo, direccion, ciudad } = req.body;

    const [result] = await pool.query(
      `INSERT INTO proveedores (nombre, nit, telefono, correo, direccion, ciudad)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [nombre, nit, telefono, correo, direccion, ciudad]
    );

    return successResponse(res, { id_proveedor: result.insertId }, 'Proveedor creado', 201);
  } catch (error) {
    return errorResponse(res, 'Error creando proveedor');
  }
};

const updateProveedor = async (req, res) => {
  try {
    const { nombre, nit, telefono, correo, direccion, ciudad, estado } = req.body;

    await pool.query(
      `UPDATE proveedores
       SET nombre = ?, nit = ?, telefono = ?, correo = ?, direccion = ?, ciudad = ?, estado = ?
       WHERE id_proveedor = ?`,
      [nombre, nit, telefono, correo, direccion, ciudad, estado, req.params.id]
    );

    return successResponse(res, null, 'Proveedor actualizado');
  } catch (error) {
    return errorResponse(res, 'Error actualizando proveedor');
  }
};

const deleteProveedor = async (req, res) => {
  try {
    await pool.query('DELETE FROM proveedores WHERE id_proveedor = ?', [req.params.id]);
    return successResponse(res, null, 'Proveedor eliminado');
  } catch (error) {
    return errorResponse(res, 'Error eliminando proveedor');
  }
};

module.exports = {
  getProveedores,
  getProveedorById,
  createProveedor,
  updateProveedor,
  deleteProveedor
};