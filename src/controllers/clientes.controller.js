const { pool } = require('../config/db');
const { successResponse, errorResponse } = require('../utils/response');

const getClientes = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM clientes ORDER BY id_cliente DESC');
    return successResponse(res, rows, 'Clientes obtenidos');
  } catch (error) {
    return errorResponse(res, 'Error obteniendo clientes');
  }
};

const getClienteById = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM clientes WHERE id_cliente = ?', [req.params.id]);

    if (!rows.length) {
      return errorResponse(res, 'Cliente no encontrado', 404);
    }

    return successResponse(res, rows[0], 'Cliente obtenido');
  } catch (error) {
    return errorResponse(res, 'Error obteniendo cliente');
  }
};

const createCliente = async (req, res) => {
  try {
    const { nombre, documento, telefono, correo, direccion, ciudad } = req.body;

    const [result] = await pool.query(
      `INSERT INTO clientes (nombre, documento, telefono, correo, direccion, ciudad)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [nombre, documento, telefono, correo, direccion, ciudad]
    );

    return successResponse(res, { id_cliente: result.insertId }, 'Cliente creado', 201);
  } catch (error) {
    return errorResponse(res, 'Error creando cliente');
  }
};

const updateCliente = async (req, res) => {
  try {
    const { nombre, documento, telefono, correo, direccion, ciudad, estado } = req.body;

    await pool.query(
      `UPDATE clientes
       SET nombre = ?, documento = ?, telefono = ?, correo = ?, direccion = ?, ciudad = ?, estado = ?
       WHERE id_cliente = ?`,
      [nombre, documento, telefono, correo, direccion, ciudad, estado, req.params.id]
    );

    return successResponse(res, null, 'Cliente actualizado');
  } catch (error) {
    return errorResponse(res, 'Error actualizando cliente');
  }
};

const deleteCliente = async (req, res) => {
  try {
    await pool.query('DELETE FROM clientes WHERE id_cliente = ?', [req.params.id]);
    return successResponse(res, null, 'Cliente eliminado');
  } catch (error) {
    return errorResponse(res, 'Error eliminando cliente');
  }
};

module.exports = {
  getClientes,
  getClienteById,
  createCliente,
  updateCliente,
  deleteCliente
};