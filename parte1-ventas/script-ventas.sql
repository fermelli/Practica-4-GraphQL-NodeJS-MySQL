-- Crear base de datos
CREATE DATABASE api_ventas_graphql;
USE api_ventas_graphql;

-- Tabla principal de ventas
CREATE TABLE ventas (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  cliente     VARCHAR(100) NOT NULL,
  fecha       DATE NOT NULL,
  total       DECIMAL(10,2) DEFAULT 0
);

-- Tabla de detalle (relación 1 a muchos)
CREATE TABLE detalle_venta (
  id              INT AUTO_INCREMENT PRIMARY KEY,
  venta_id        INT NOT NULL,
  producto        VARCHAR(100) NOT NULL,
  cantidad        INT NOT NULL,
  precio_unitario DECIMAL(10,2) NOT NULL,
  FOREIGN KEY (venta_id) REFERENCES ventas(id) ON DELETE CASCADE
);

-- Datos de prueba
INSERT INTO ventas (cliente, fecha, total) VALUES
   ('Carlos López', '2024-01-15', 450.00),
   ('María García', '2024-01-16', 120.50);

INSERT INTO detalle_venta (venta_id, producto, cantidad, precio_unitario) VALUES
   (1, 'Laptop', 1, 350.00),
   (1, 'Mouse', 2, 50.00),
   (2, 'Teclado', 1, 120.50);
