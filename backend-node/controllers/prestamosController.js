const pool = require('../config/db');

/**
 * Consultar todos los préstamos registrados.
 */
const obtenerPrestamos = async (req, res) => {
  try {
    const [prestamos] = await pool.query(`
      SELECT
        p.id,
        p.equipo_id,
        e.codigo AS codigo_equipo,
        e.nombre AS nombre_equipo,
        e.categoria,
        e.laboratorio,
        p.estudiante,
        p.identificacion,
        p.correo,
        p.fecha_prestamo,
        p.fecha_devolucion_estimada,
        p.observaciones,
        p.estado,
        p.autor,
        p.fecha_registro
      FROM prestamos p
      INNER JOIN equipos e
        ON p.equipo_id = e.id
      ORDER BY p.id DESC
    `);

    res.status(200).json(prestamos);
  } catch (error) {
    console.error('Error al consultar préstamos:', error);

    res.status(500).json({
      mensaje: 'No fue posible consultar los préstamos',
      error: error.message
    });
  }
};

/**
 * Consultar un préstamo mediante su ID.
 */
const obtenerPrestamoPorId = async (req, res) => {
  try {
    const { id } = req.params;

    const [prestamos] = await pool.query(
      `
      SELECT
        p.id,
        p.equipo_id,
        e.codigo AS codigo_equipo,
        e.nombre AS nombre_equipo,
        e.categoria,
        e.laboratorio,
        p.estudiante,
        p.identificacion,
        p.correo,
        p.fecha_prestamo,
        p.fecha_devolucion_estimada,
        p.observaciones,
        p.estado,
        p.autor,
        p.fecha_registro
      FROM prestamos p
      INNER JOIN equipos e
        ON p.equipo_id = e.id
      WHERE p.id = ?
      `,
      [id]
    );

    if (prestamos.length === 0) {
      return res.status(404).json({
        mensaje: 'El préstamo solicitado no existe'
      });
    }

    res.status(200).json(prestamos[0]);
  } catch (error) {
    console.error('Error al consultar el préstamo:', error);

    res.status(500).json({
      mensaje: 'No fue posible consultar el préstamo',
      error: error.message
    });
  }
};

/**
 * Registrar un préstamo y cambiar el equipo a Prestado.
 */
const registrarPrestamo = async (req, res) => {
  let conexion;

  try {
    const {
      equipo_id,
      estudiante,
      identificacion,
      correo,
      fecha_devolucion_estimada,
      observaciones
    } = req.body;

    if (
      !equipo_id ||
      !estudiante ||
      !identificacion ||
      !fecha_devolucion_estimada
    ) {
      return res.status(400).json({
        mensaje:
          'Equipo, estudiante, identificación y fecha de devolución son obligatorios'
      });
    }

    conexion = await pool.getConnection();
    await conexion.beginTransaction();

    const [equipos] = await conexion.query(
      `
      SELECT *
      FROM equipos
      WHERE id = ?
      FOR UPDATE
      `,
      [equipo_id]
    );

    if (equipos.length === 0) {
      await conexion.rollback();

      return res.status(404).json({
        mensaje: 'El equipo seleccionado no existe'
      });
    }

    const equipo = equipos[0];

    if (equipo.estado !== 'Disponible') {
      await conexion.rollback();

      return res.status(409).json({
        mensaje: `El equipo no está disponible. Estado actual: ${equipo.estado}`
      });
    }

    const [prestamosActivos] = await conexion.query(
      `
      SELECT id
      FROM prestamos
      WHERE equipo_id = ?
        AND estado = 'Activo'
      `,
      [equipo_id]
    );

    if (prestamosActivos.length > 0) {
      await conexion.rollback();

      return res.status(409).json({
        mensaje: 'El equipo ya posee un préstamo activo'
      });
    }

    const [resultadoPrestamo] = await conexion.query(
      `
      INSERT INTO prestamos (
        equipo_id,
        estudiante,
        identificacion,
        correo,
        fecha_devolucion_estimada,
        observaciones,
        estado,
        autor
      )
      VALUES (?, ?, ?, ?, ?, ?, 'Activo', ?)
      `,
      [
        equipo_id,
        estudiante.trim(),
        identificacion.trim(),
        correo?.trim() || null,
        fecha_devolucion_estimada,
        observaciones?.trim() || null,
        'Juan Sebastián Alcívar López'
      ]
    );

    await conexion.query(
      `
      UPDATE equipos
      SET estado = 'Prestado'
      WHERE id = ?
      `,
      [equipo_id]
    );

    await conexion.commit();

    res.status(201).json({
      mensaje: 'Préstamo registrado correctamente',
      prestamo: {
        id: resultadoPrestamo.insertId,
        equipo_id,
        estudiante,
        identificacion,
        correo: correo || null,
        fecha_devolucion_estimada,
        observaciones: observaciones || null,
        estado: 'Activo'
      }
    });
  } catch (error) {
    if (conexion) {
      await conexion.rollback();
    }

    console.error('Error al registrar el préstamo:', error);

    res.status(500).json({
      mensaje: 'No fue posible registrar el préstamo',
      error: error.message
    });
  } finally {
    if (conexion) {
      conexion.release();
    }
  }
};

/**
 * Eliminar un préstamo y devolver el equipo a Disponible.
 */
const eliminarPrestamo = async (req, res) => {
  let conexion;

  try {
    const { id } = req.params;

    conexion = await pool.getConnection();
    await conexion.beginTransaction();

    const [prestamos] = await conexion.query(
      `
      SELECT *
      FROM prestamos
      WHERE id = ?
      FOR UPDATE
      `,
      [id]
    );

    if (prestamos.length === 0) {
      await conexion.rollback();

      return res.status(404).json({
        mensaje: 'El préstamo solicitado no existe'
      });
    }

    const prestamo = prestamos[0];

    await conexion.query(
      `
      DELETE FROM prestamos
      WHERE id = ?
      `,
      [id]
    );

    await conexion.query(
      `
      UPDATE equipos
      SET estado = 'Disponible'
      WHERE id = ?
      `,
      [prestamo.equipo_id]
    );

    await conexion.commit();

    res.status(200).json({
      mensaje: 'Préstamo eliminado correctamente y equipo liberado',
      prestamoEliminado: id,
      equipoActualizado: prestamo.equipo_id
    });
  } catch (error) {
    if (conexion) {
      await conexion.rollback();
    }

    console.error('Error al eliminar el préstamo:', error);

    res.status(500).json({
      mensaje: 'No fue posible eliminar el préstamo',
      error: error.message
    });
  } finally {
    if (conexion) {
      conexion.release();
    }
  }
};

module.exports = {
  obtenerPrestamos,
  obtenerPrestamoPorId,
  registrarPrestamo,
  eliminarPrestamo
};