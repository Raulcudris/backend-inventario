const { pool } = require('../config/db');
const { successResponse, errorResponse } = require('../utils/response');

const getProductos = async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT
        p.*,
        c.nombre AS categoria,
        pr.nombre AS proveedor
      FROM productos p
      INNER JOIN categorias c ON p.id_categoria = c.id_categoria
      LEFT JOIN proveedores pr ON p.id_proveedor = pr.id_proveedor
      ORDER BY p.id_producto DESC
    `);

    return successResponse(res, rows, 'Productos obtenidos');
  } catch (error) {
    return errorResponse(res, 'Error obteniendo productos');
  }
};

const getProductoById = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM productos WHERE id_producto = ?', [req.params.id]);

    if (!rows.length) {
      return errorResponse(res, 'Producto no encontrado', 404);
    }

    return successResponse(res, rows[0], 'Producto obtenido');
  } catch (error) {
    return errorResponse(res, 'Error obteniendo producto');
  }
};

const getProductosStockBajo = async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT *
      FROM productos
      WHERE stock_actual <= stock_minimo
      ORDER BY stock_actual ASC
    `);

    return successResponse(res, rows, 'Productos con stock bajo');
  } catch (error) {
    return errorResponse(res, 'Error obteniendo productos con stock bajo');
  }
};

const createProducto = async (req, res) => {
  try {
    const {
      codigo,
      nombre,
      descripcion,
      id_categoria,
      id_proveedor,
      precio_compra,
      precio_venta,
      stock_actual,
      stock_minimo,
      unidad_medida
    } = req.body;

    const [result] = await pool.query(
      `INSERT INTO productos
      (codigo, nombre, descripcion, id_categoria, id_proveedor, precio_compra, precio_venta, stock_actual, stock_minimo, unidad_medida)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        codigo,
        nombre,
        descripcion,
        id_categoria,
        id_proveedor,
        precio_compra,
        precio_venta,
        stock_actual,
        stock_minimo,
        unidad_medida
      ]
    );

    return successResponse(res, { id_producto: result.insertId }, 'Producto creado', 201);
  } catch (error) {
    return errorResponse(res, 'Error creando producto');
  }
};

const updateProducto = async (req, res) => {
  try {
    const {
      codigo,
      nombre,
      descripcion,
      id_categoria,
      id_proveedor,
      precio_compra,
      precio_venta,
      stock_actual,
      stock_minimo,
      unidad_medida,
      estado
    } = req.body;

    await pool.query(
      `UPDATE productos
       SET codigo = ?, nombre = ?, descripcion = ?, id_categoria = ?, id_proveedor = ?,
           precio_compra = ?, precio_venta = ?, stock_actual = ?, stock_minimo = ?,
           unidad_medida = ?, estado = ?
       WHERE id_producto = ?`,
      [
        codigo,
        nombre,
        descripcion,
        id_categoria,
        id_proveedor,
        precio_compra,
        precio_venta,
        stock_actual,
        stock_minimo,
        unidad_medida,
        estado,
        req.params.id
      ]
    );

    return successResponse(res, null, 'Producto actualizado');
  } catch (error) {
    return errorResponse(res, 'Error actualizando producto');
  }
};

const deleteProducto = async (req, res) => {
  try {
    await pool.query('DELETE FROM productos WHERE id_producto = ?', [req.params.id]);
    return successResponse(res, null, 'Producto eliminado');
  } catch (error) {
    return errorResponse(res, 'Error eliminando producto');
  }
};

module.exports = {
  getProductos,
  getProductoById,
  getProductosStockBajo,
  createProducto,
  updateProducto,
  deleteProducto
};