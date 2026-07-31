const mysql = require('mysql2/promise');
require('dotenv').config();

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

async function comprobarConexion() {
  try {
    const conexion = await pool.getConnection();

    console.log('Conexión exitosa con MySQL');
    console.log(`Base de datos: ${process.env.DB_NAME}`);

    conexion.release();
  } catch (error) {
    console.error('Error al conectar con MySQL:');
    console.error(error.message);
  }
}

comprobarConexion();

module.exports = pool;