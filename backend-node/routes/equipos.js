const express = require('express');

const {
  obtenerEquipos,
  obtenerEquipoPorId,
  actualizarEstadoEquipo
} = require('../controllers/equiposController');

const router = express.Router();

// GET /api/equipos
router.get('/', obtenerEquipos);

// GET /api/equipos/1
router.get('/:id', obtenerEquipoPorId);

// PUT /api/equipos/1/estado
router.put('/:id/estado', actualizarEstadoEquipo);

module.exports = router;