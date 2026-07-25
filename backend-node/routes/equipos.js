const express = require('express');
const router = express.Router();

const equiposController = require('../controllers/equiposController');

// GET - Consultar todos los equipos
router.get('/', equiposController.obtenerEquipos);
// GET - Consultar un equipo por código
router.get('/:codigo', equiposController.obtenerEquipoPorCodigo);

router.post('/', equiposController.registrarEquipo);

router.put('/:codigo', equiposController.actualizarEstado);

module.exports = router;