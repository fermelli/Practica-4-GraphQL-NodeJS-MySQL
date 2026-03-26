-- Crear base de datos
CREATE DATABASE api_inventario;
USE api_inventario;

-- Tabla de productos
CREATE TABLE productos (
  id           INT AUTO_INCREMENT PRIMARY KEY,
  nombre       VARCHAR(100) NOT NULL,
  categoria    VARCHAR(50)  NOT NULL,
  stock_actual INT DEFAULT 0,
  precio       DECIMAL(10,2) NOT NULL
);

-- Tabla de proveedores
CREATE TABLE proveedores (
  id       INT AUTO_INCREMENT PRIMARY KEY,
  nombre   VARCHAR(100) NOT NULL,
  telefono VARCHAR(20),
  ciudad   VARCHAR(50)
);

-- Tabla de movimientos
CREATE TABLE movimientos (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  producto_id INT NOT NULL,
  tipo        ENUM('ENTRADA', 'SALIDA') NOT NULL,
  cantidad    INT NOT NULL,
  fecha       DATE NOT NULL,
  observacion VARCHAR(200),
  FOREIGN KEY (producto_id) REFERENCES productos(id) ON DELETE CASCADE
);

-- Datos de prueba: productos
INSERT INTO productos (nombre, categoria, stock_actual, precio) VALUES
  ('Laptop HP', 'Electrónica', 25, 3500.00),
  ('Mouse Logitech', 'Accesorios', 100, 150.00),
  ('Teclado Mecánico', 'Accesorios', 50, 350.00),
  ('Monitor Samsung', 'Electrónica', 15, 2800.00);

-- Datos de prueba: proveedores
INSERT INTO proveedores (nombre, telefono, ciudad) VALUES
  ('TechDistribuciones', '555-1234', 'Ciudad de México'),
  ('Accesorios Global', '555-5678', 'Guadalajara');

-- Datos de prueba: movimientos
INSERT INTO movimientos (producto_id, tipo, cantidad, fecha, observacion) VALUES
  (1, 'ENTRADA', 30, '2024-01-10', 'Compra inicial a proveedor'),
  (1, 'SALIDA', 5, '2024-01-15', 'Venta a cliente corporativo'),
  (2, 'ENTRADA', 100, '2024-01-12', 'Reposición de stock'),
  (3, 'ENTRADA', 50, '2024-01-12', 'Compra a proveedor ABC');
