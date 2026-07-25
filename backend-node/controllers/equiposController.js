const conexion = require('../config/db');

// Obtener todos los equipos
const obtenerEquipos = (req, res) => {
    const sql = 'SELECT * FROM equipos';

    conexion.query(sql, (err, resultados) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ mensaje: 'Error al consultar los equipos' });
        }

        res.json(resultados);
    });
};

// Obtener un equipo por código
const obtenerEquipoPorCodigo = (req, res) => {
    const { codigo } = req.params;

    const sql = 'SELECT * FROM equipos WHERE codigo = ?';

    conexion.query(sql, [codigo], (err, resultados) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ mensaje: 'Error al consultar el equipo' });
        }

        if (resultados.length === 0) {
            return res.status(404).json({ mensaje: 'Equipo no encontrado' });
        }

        res.json(resultados[0]);
    });
};

// Registrar un nuevo equipo
const registrarEquipo = (req, res) => {

    const { nombre, categoria, laboratorio, estado, responsable } = req.body;

    const sql = `
        INSERT INTO equipos (nombre, categoria, laboratorio, estado, responsable)
        VALUES (?, ?, ?, ?, ?)
    `;

    conexion.query(
        sql,
        [nombre, categoria, laboratorio, estado, responsable],
        (err, resultado) => {
            if (err) {
                console.error(err);
                return res.status(500).json({ mensaje: 'Error al registrar el equipo' });
            }

            res.status(201).json({
                mensaje: 'Equipo registrado correctamente',
                codigo: resultado.insertId
            });
        }
    );
};

// Actualizar el estado de un equipo
const actualizarEstado = (req, res) => {

    const { codigo } = req.params;
    const { estado } = req.body;

    const sql = 'UPDATE equipos SET estado = ? WHERE codigo = ?';

    conexion.query(sql, [estado, codigo], (err, resultado) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ mensaje: 'Error al actualizar el estado' });
        }

        if (resultado.affectedRows === 0) {
            return res.status(404).json({ mensaje: 'Equipo no encontrado' });
        }

        res.json({ mensaje: 'Estado actualizado correctamente' });
    });
};

module.exports = {
    obtenerEquipos,
    obtenerEquipoPorCodigo,
    registrarEquipo,
    actualizarEstado
};