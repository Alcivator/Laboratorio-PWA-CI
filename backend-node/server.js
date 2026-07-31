const express = require('express');
const cors = require('cors');
require('dotenv').config();

const equiposRoutes = require('./routes/equipos');
const prestamosRoutes = require('./routes/prestamos');

const app = express();
const PORT = process.env.PORT || 3000;

// Permite solicitudes desde Angular.
app.use(cors());

// Permite recibir datos JSON.
app.use(express.json());

// Ruta inicial de comprobación.
app.get('/', (req, res) => {
  res.json({
    aplicacion: 'TechInventory Solutions',
    descripcion: 'API REST para préstamos de equipos tecnológicos',
    autor: 'Juan Sebastián Alcívar López',
    estado: 'Servidor funcionando correctamente'
  });
});

// Rutas principales.
app.use('/api/equipos', equiposRoutes);
app.use('/api/prestamos', prestamosRoutes);

// Control de rutas inexistentes.
app.use((req, res) => {
  res.status(404).json({
    mensaje: 'La ruta solicitada no existe'
  });
});

// Control general de errores.
app.use((error, req, res, next) => {
  console.error(error);

  res.status(500).json({
    mensaje: 'Ocurrió un error interno en el servidor'
  });
});

app.listen(PORT, () => {
  console.log(`Servidor TechInventory ejecutándose en http://localhost:${PORT}`);
});