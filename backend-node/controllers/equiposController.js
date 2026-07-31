const pool = require('../config/db');

/**
 * Consultar todos los equipos.
 */
const obtenerEquipos = async (req, res) => {
  try {
    const [equipos] = await pool.query(`
      SELECT
        id,
        codigo,
        nombre,
        categoria,
        laboratorio,
        estado,
        responsable,
        descripcion,
        autor,
        fecha_registro
      FROM equipos
      ORDER BY id ASC
    `);

    res.status(200).json(equipos);
  } catch (error) {
    console.error('Error al consultar equipos:', error);

    res.status(500).json({
      mensaje: 'No fue posible consultar los equipos',
      error: error.message
    });
  }
};

/**
 * Consultar un equipo mediante su ID.
 */
const obtenerEquipoPorId = async (req, res) => {
  try {
    const { id } = req.params;

    const [equipos] = await pool.query(
      `
      SELECT
        id,
        codigo,
        nombre,
        categoria,
        laboratorio,
        estado,
        responsable,
        descripcion,
        autor,
        fecha_registro
      FROM equipos
      WHERE id = ?
      `,
      [id]
    );

    if (equipos.length === 0) {
      return res.status(404).json({
        mensaje: 'El equipo solicitado no existe'
      });
    }

    res.status(200).json(equipos[0]);
  } catch (error) {
    console.error('Error al consultar el equipo:', error);

    res.status(500).json({
      mensaje: 'No fue posible consultar el equipo',
      error: error.message
    });
  }
};

/**
 * Actualizar únicamente el estado de un equipo.
 */
const actualizarEstadoEquipo = async (req, res) => {
  try {
    const { id } = req.params;
    const { estado } = req.body;

    const estadosPermitidos = [
      'Disponible',
      'Prestado',
      'Mantenimiento',
      'Fuera de servicio'
    ];

    if (!estado) {
      return res.status(400).json({
        mensaje: 'El estado es obligatorio'
      });
    }

    if (!estadosPermitidos.includes(estado)) {
      return res.status(400).json({
        mensaje: 'El estado enviado no es válido',
        estadosPermitidos
      });
    }

    const [resultado] = await pool.query(
      `
      UPDATE equipos
      SET estado = ?
      WHERE id = ?
      `,
      [estado, id]
    );

    if (resultado.affectedRows === 0) {
      return res.status(404).json({
        mensaje: 'El equipo solicitado no existe'
      });
    }

    const [equiposActualizados] = await pool.query(
      `
      SELECT *
      FROM equipos
      WHERE id = ?
      `,
      [id]
    );

    res.status(200).json({
      mensaje: 'Estado del equipo actualizado correctamente',
      equipo: equiposActualizados[0]
    });
  } catch (error) {
    console.error('Error al actualizar el estado:', error);

    res.status(500).json({
      mensaje: 'No fue posible actualizar el estado del equipo',
      error: error.message
    });
  }
};

module.exports = {
  obtenerEquipos,
  obtenerEquipoPorId,
  actualizarEstadoEquipo
};