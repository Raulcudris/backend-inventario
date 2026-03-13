const { pool } = require('../config/db');

const registrarVenta = async (data) => {
  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    const {
      numero_factura,
      id_cliente,
      id_usuario,
      subtotal,
      impuesto,
      total,
      observacion,
      detalles
    } = data;

    const [ventaResult] = await connection.query(
      `INSERT INTO ventas
      (numero_factura, id_cliente, id_usuario, subtotal, impuesto, total, observacion)
      VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [numero_factura, id_cliente, id_usuario, subtotal, impuesto, total, observacion]
    );

    const id_venta = ventaResult.insertId;

    for (const item of detalles) {
      const [productoRows] = await connection.query(
        'SELECT stock_actual FROM productos WHERE id_producto = ? FOR UPDATE',
        [item.id_producto]
      );

      const stockAnterior = productoRows[0].stock_actual;

      if (stockAnterior < item.cantidad) {
        throw new Error(`Stock insuficiente para el producto ${item.id_producto}`);
      }

      const stockNuevo = stockAnterior - Number(item.cantidad);

      await connection.query(
        `INSERT INTO venta_detalle
        (id_venta, id_producto, cantidad, precio_unitario, subtotal)
        VALUES (?, ?, ?, ?, ?)`,
        [id_venta, item.id_producto, item.cantidad, item.precio_unitario, item.subtotal]
      );

      await connection.query(
        `UPDATE productos
         SET stock_actual = ?
         WHERE id_producto = ?`,
        [stockNuevo, item.id_producto]
      );

      await connection.query(
        `INSERT INTO movimientos_inventario
        (id_producto, tipo_movimiento, referencia, cantidad, stock_anterior, stock_nuevo, observacion, id_usuario)
        VALUES (?, 'SALIDA', ?, ?, ?, ?, ?, ?)`,
        [
          item.id_producto,
          `VENTA ${numero_factura || id_venta}`,
          item.cantidad,
          stockAnterior,
          stockNuevo,
          observacion || 'Salida por venta',
          id_usuario
        ]
      );
    }

    await connection.commit();

    return { id_venta };
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
};

module.exports = {
  registrarVenta
};