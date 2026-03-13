const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

const productosRoutes = require('./routes/productos.routes');
const categoriasRoutes = require('./routes/categorias.routes');
const proveedoresRoutes = require('./routes/proveedores.routes');
const clientesRoutes = require('./routes/clientes.routes');
const comprasRoutes = require('./routes/compras.routes');
const ventasRoutes = require('./routes/ventas.routes');
const movimientosRoutes = require('./routes/movimientos.routes');

const notFound = require('./middlewares/notFound');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    ok: true,
    message: 'API de inventario funcionando'
  });
});

app.use('/api/productos', productosRoutes);
app.use('/api/categorias', categoriasRoutes);
app.use('/api/proveedores', proveedoresRoutes);
app.use('/api/clientes', clientesRoutes);
app.use('/api/compras', comprasRoutes);
app.use('/api/ventas', ventasRoutes);
app.use('/api/movimientos', movimientosRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;