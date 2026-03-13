const { pool } = require('../config/db');

const registrarCompra = async (data) => {
  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    const {
      numero_factura,
      id_proveedor,
      id_usuario,
      subtotal,
      impuesto,
      total,
      observacion,
      detalles
    } = data;

    const [compraResult] = await connection.query(
      `INSERT INTO compras
      (numero_factura, id_proveedor, id_usuario, subtotal, impuesto, total, observacion)
      VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [numero_factura, id_proveedor, id_usuario, subtotal, impuesto, total, observacion]
    );

    const id_compra = compraResult.insertId;

    for (const item of detalles) {
      const [productoRows] = await connection.query(
        'SELECT stock_actual FROM productos WHERE id_producto = ? FOR UPDATE',
        [item.id_producto]
      );

      const stockAnterior = productoRows[0].stock_actual;
      const stockNuevo = stockAnterior + Number(item.cantidad);

      await connection.query(
        `INSERT INTO compra_detalle
        (id_compra, id_producto, cantidad, precio_unitario, subtotal)
        VALUES (?, ?, ?, ?, ?)`,
        [id_compra, item.id_producto, item.cantidad, item.precio_unitario, item.subtotal]
      );

      await connection.query(
        `UPDATE productos
         SET stock_actual = ?, precio_compra = ?
         WHERE id_producto = ?`,
        [stockNuevo, item.precio_unitario, item.id_producto]
      );

      await connection.query(
        `INSERT INTO movimientos_inventario
        (id_producto, tipo_movimiento, referencia, cantidad, stock_anterior, stock_nuevo, observacion, id_usuario)
        VALUES (?, 'ENTRADA', ?, ?, ?, ?, ?, ?)`,
        [
          item.id_producto,
          `COMPRA ${numero_factura || id_compra}`,
          item.cantidad,
          stockAnterior,
          stockNuevo,
          observacion || 'Entrada por compra',
          id_usuario
        ]
      );
    }

    await connection.commit();

    return { id_compra };
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
};

module.exports = {
  registrarCompra
};