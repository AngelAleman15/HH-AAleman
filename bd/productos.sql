CREATE DATABASE productos;

USE productos;

CREATE TABLE productos (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nombre VARCHAR(100) NOT NULL,
    descripcion TEXT,
    precio TEXT NOT NULL,
    imagen VARCHAR(255) NOT NULL
);
