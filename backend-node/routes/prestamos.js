const express = require('express');

const {
  obtenerPrestamos,
  obtenerPrestamoPorId,
  registrarPrestamo,
  eliminarPrestamo
} = require('../controllers/prestamosController');

const router = express.Router();

// GET /api/prestamos
router.get('/', obtenerPrestamos);

// GET /api/prestamos/1
router.get('/:id', obtenerPrestamoPorId);

// POST /api/prestamos
router.post('/', registrarPrestamo);

// DELETE /api/prestamos/1
router.delete('/:id', eliminarPrestamo);

module.exports = router;