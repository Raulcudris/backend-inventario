const { pool } = require('../config/db');
const { successResponse, errorResponse } = require('../utils/response');

const getCategorias = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM categorias ORDER BY id_categoria DESC');
    return successResponse(res, rows, 'Categorías obtenidas');
  } catch (error) {
    return errorResponse(res, 'Error obteniendo categorías');
  }
};

const getCategoriaById = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM categorias WHERE id_categoria = ?', [req.params.id]);

    if (!rows.length) {
      return errorResponse(res, 'Categoría no encontrada', 404);
    }

    return successResponse(res, rows[0], 'Categoría obtenida');
  } catch (error) {
    return errorResponse(res, 'Error obteniendo categoría');
  }
};

const createCategoria = async (req, res) => {
  try {
    const { nombre, descripcion } = req.body;

    const [result] = await pool.query(
      'INSERT INTO categorias (nombre, descripcion) VALUES (?, ?)',
      [nombre, descripcion]
    );

    return successResponse(res, { id_categoria: result.insertId }, 'Categoría creada', 201);
  } catch (error) {
    return errorResponse(res, 'Error creando categoría');
  }
};

const updateCategoria = async (req, res) => {
  try {
    const { nombre, descripcion, estado } = req.body;

    await pool.query(
      'UPDATE categorias SET nombre = ?, descripcion = ?, estado = ? WHERE id_categoria = ?',
      [nombre, descripcion, estado, req.params.id]
    );

    return successResponse(res, null, 'Categoría actualizada');
  } catch (error) {
    return errorResponse(res, 'Error actualizando categoría');
  }
};

const deleteCategoria = async (req, res) => {
  try {
    await pool.query('DELETE FROM categorias WHERE id_categoria = ?', [req.params.id]);
    return successResponse(res, null, 'Categoría eliminada');
  } catch (error) {
    return errorResponse(res, 'Error eliminando categoría');
  }
};

module.exports = {
  getCategorias,
  getCategoriaById,
  createCategoria,
  updateCategoria,
  deleteCategoria
};