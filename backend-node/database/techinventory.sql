DROP DATABASE IF EXISTS techinventory;

CREATE DATABASE techinventory
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE techinventory;

CREATE TABLE equipos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    codigo VARCHAR(30) NOT NULL UNIQUE,
    nombre VARCHAR(100) NOT NULL,
    categoria VARCHAR(60) NOT NULL,
    laboratorio VARCHAR(60) NOT NULL,
    estado ENUM(
        'Disponible',
        'Prestado',
        'Mantenimiento',
        'Fuera de servicio'
    ) NOT NULL DEFAULT 'Disponible',
    responsable VARCHAR(100),
    descripcion VARCHAR(255),
    autor VARCHAR(120) NOT NULL DEFAULT 'Juan Sebastián Alcívar López',
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE prestamos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    equipo_id INT NOT NULL,
    estudiante VARCHAR(120) NOT NULL,
    identificacion VARCHAR(20) NOT NULL,
    correo VARCHAR(120),
    fecha_prestamo DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    fecha_devolucion_estimada DATE NOT NULL,
    observaciones VARCHAR(255),
    estado ENUM(
        'Activo',
        'Devuelto',
        'Cancelado'
    ) NOT NULL DEFAULT 'Activo',
    autor VARCHAR(120) NOT NULL DEFAULT 'Juan Sebastián Alcívar López',
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_prestamos_equipos
        FOREIGN KEY (equipo_id)
        REFERENCES equipos(id)
        ON UPDATE CASCADE
        ON DELETE RESTRICT
);

INSERT INTO equipos
(codigo, nombre, categoria, laboratorio, estado, responsable, descripcion)
VALUES
(
    'EQ-001',
    'Dell OptiPlex 7090',
    'Computador',
    'Laboratorio 1',
    'Disponible',
    'Juan Sebastián Alcívar López',
    'Computador de escritorio para prácticas de programación'
),
(
    'EQ-002',
    'HP ProBook 450',
    'Laptop',
    'Laboratorio 2',
    'Disponible',
    'Juan Sebastián Alcívar López',
    'Equipo portátil para actividades académicas'
),
(
    'EQ-003',
    'Proyector Epson X49',
    'Proyector',
    'Laboratorio 1',
    'Mantenimiento',
    'Juan Sebastián Alcívar López',
    'Proyector multimedia del laboratorio'
),
(
    'EQ-004',
    'Switch Cisco 2960',
    'Redes',
    'Laboratorio de Redes',
    'Disponible',
    'Juan Sebastián Alcívar López',
    'Switch utilizado para prácticas de redes'
),
(
    'EQ-005',
    'Monitor LG 24 pulgadas',
    'Monitor',
    'Laboratorio 3',
    'Fuera de servicio',
    'Juan Sebastián Alcívar López',
    'Monitor destinado a prácticas de desarrollo web'
);

SELECT * FROM equipos;
SELECT * FROM prestamos;