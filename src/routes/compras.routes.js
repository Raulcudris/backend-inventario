const express = require('express');
const router = express.Router();
const controller = require('../controllers/compras.controller');

router.get('/', controller.getCompras);
router.get('/:id', controller.getCompraById);
router.post('/', controller.createCompra);

module.exports = router;