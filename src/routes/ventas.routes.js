const express = require('express');
const router = express.Router();
const controller = require('../controllers/ventas.controller');

router.get('/', controller.getVentas);
router.get('/:id', controller.getVentaById);
router.post('/', controller.createVenta);

module.exports = router;