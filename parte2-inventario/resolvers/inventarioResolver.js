// resolvers/inventarioResolver.js
const db = require("../db");

// =============================================
// QUERIES
// =============================================

// —— QUERY: Listar todos los productos ————————
const productos = () => {
  return new Promise((resolve, reject) => {
    db.query("SELECT * FROM productos", (err, results) => {
      if (err) return reject(err);
      resolve(results);
    });
  });
};

// —— QUERY: Un producto con sus movimientos ——————
const producto = ({ id }) => {
  return new Promise((resolve, reject) => {
    // Primero obtenemos el producto
    db.query(
      "SELECT * FROM productos WHERE id = ?",
      [id],
      (err, productoResult) => {
        if (err) return reject(err);
        if (productoResult.length === 0)
          return reject(new Error("Producto no encontrado"));

        const productoData = productoResult[0];

        // Luego obtenemos los movimientos de ese producto
        db.query(
          "SELECT * FROM movimientos WHERE producto_id = ?",
          [id],
          (err2, movimientos) => {
            if (err2) return reject(err2);
            productoData.movimientos = movimientos; // Añadimos los movimientos al producto
            resolve(productoData);
          },
        );
      },
    );
  });
};

// —— QUERY: Movimientos filtrados por producto ————
const movimientos = ({ producto_id }) => {
  return new Promise((resolve, reject) => {
    db.query(
      "SELECT * FROM movimientos WHERE producto_id = ?",
      [producto_id],
      (err, results) => {
        if (err) return reject(err);
        resolve(results);
      },
    );
  });
};

// —— QUERY: Listar todos los proveedores ——————
const proveedores = () => {
  return new Promise((resolve, reject) => {
    db.query("SELECT * FROM proveedores", (err, results) => {
      if (err) return reject(err);
      resolve(results);
    });
  });
};

// —— QUERY: Obtener un proveedor por ID ——————
const proveedor = ({ id }) => {
  return new Promise((resolve, reject) => {
    db.query("SELECT * FROM proveedores WHERE id = ?", [id], (err, results) => {
      if (err) return reject(err);
      if (results.length === 0)
        return reject(new Error("Proveedor no encontrado"));
      resolve(results[0]);
    });
  });
};

// =============================================
// MUTATIONS
// =============================================

// —— MUTATION: Crear un nuevo producto ————————
const crearProducto = ({ input }) => {
  return new Promise((resolve, reject) => {
    const { nombre, categoria, stock_actual, precio } = input;
    const stock = stock_actual || 0;

    db.query(
      "INSERT INTO productos (nombre, categoria, stock_actual, precio) VALUES (?, ?, ?, ?)",
      [nombre, categoria, stock, precio],
      (err, result) => {
        if (err) return reject(err);
        resolve({
          id: result.insertId,
          nombre,
          categoria,
          stock_actual: stock,
          precio,
        });
      },
    );
  });
};

// —— MUTATION: Registrar movimiento de stock ——————
// Esta es la operación más compleja del sistema:
// 1. Obtener el stock actual del producto
// 2. Calcular nuevo stock (ENTRADA suma, SALIDA resta)
// 3. Validar que no quede stock negativo
// 4. Insertar en movimientos
// 5. Actualizar stock_actual del producto
// 6. Devolver el movimiento creado
const registrarMovimiento = ({ input }) => {
  return new Promise((resolve, reject) => {
    const { producto_id, tipo, cantidad, fecha, observacion } = input;

    // 1. Obtener el stock actual del producto
    db.query(
      "SELECT * FROM productos WHERE id = ?",
      [producto_id],
      (err, productoResult) => {
        if (err) return reject(err);
        if (productoResult.length === 0)
          return reject(new Error("Producto no encontrado"));

        const productoData = productoResult[0];

        // 2. Calcular nuevo stock
        let nuevo_stock;
        if (tipo === "ENTRADA") {
          nuevo_stock = productoData.stock_actual + cantidad;
        } else {
          nuevo_stock = productoData.stock_actual - cantidad;
        }

        // 3. Validar: si SALIDA y nuevo_stock < 0 → rechazar con error
        if (tipo === "SALIDA" && nuevo_stock < 0) {
          return reject(
            new Error(
              "Stock insuficiente. Stock actual: " + productoData.stock_actual,
            ),
          );
        }

        // 4. Insertar en movimientos
        db.query(
          "INSERT INTO movimientos (producto_id, tipo, cantidad, fecha, observacion) VALUES (?, ?, ?, ?, ?)",
          [producto_id, tipo, cantidad, fecha, observacion || null],
          (err2, result) => {
            if (err2) return reject(err2);

            const movimientoId = result.insertId;

            // 5. UPDATE productos SET stock_actual = nuevo_stock WHERE id = ?
            db.query(
              "UPDATE productos SET stock_actual = ? WHERE id = ?",
              [nuevo_stock, producto_id],
              (err3) => {
                if (err3) return reject(err3);

                // 6. Devolver el movimiento creado
                resolve({
                  id: movimientoId,
                  producto_id,
                  tipo,
                  cantidad,
                  fecha,
                  observacion: observacion || null,
                });
              },
            );
          },
        );
      },
    );
  });
};

// —— MUTATION: Actualizar stock manualmente ——————
const actualizarStock = ({ id, stock_actual }) => {
  return new Promise((resolve, reject) => {
    db.query(
      "UPDATE productos SET stock_actual = ? WHERE id = ?",
      [stock_actual, id],
      (err) => {
        if (err) return reject(err);
        db.query("SELECT * FROM productos WHERE id = ?", [id], (err2, rows) => {
          if (err2) return reject(err2);
          if (rows.length === 0)
            return reject(new Error("Producto no encontrado"));
          resolve(rows[0]);
        });
      },
    );
  });
};

// —— MUTATION: Eliminar un producto ————————————
const eliminarProducto = ({ id }) => {
  return new Promise((resolve, reject) => {
    db.query("DELETE FROM productos WHERE id = ?", [id], (err, result) => {
      if (err) return reject(err);
      if (result.affectedRows === 0)
        return reject(new Error("Producto no encontrado"));
      resolve(`Producto con id ${id} eliminado correctamente`);
    });
  });
};

// —— MUTATION: Crear un nuevo proveedor ——————
const crearProveedor = ({ input }) => {
  return new Promise((resolve, reject) => {
    const { nombre, telefono, ciudad } = input;

    db.query(
      "INSERT INTO proveedores (nombre, telefono, ciudad) VALUES (?, ?, ?)",
      [nombre, telefono || null, ciudad || null],
      (err, result) => {
        if (err) return reject(err);
        resolve({
          id: result.insertId,
          nombre,
          telefono: telefono || null,
          ciudad: ciudad || null,
        });
      },
    );
  });
};

// —— MUTATION: Modificar un proveedor ——————————
const modificarProveedor = ({ id, input }) => {
  return new Promise((resolve, reject) => {
    const { nombre, telefono, ciudad } = input;

    // Construir dinámicamente los campos a actualizar
    const campos = [];
    const valores = [];

    if (nombre !== undefined) {
      campos.push("nombre = ?");
      valores.push(nombre);
    }
    if (telefono !== undefined) {
      campos.push("telefono = ?");
      valores.push(telefono);
    }
    if (ciudad !== undefined) {
      campos.push("ciudad = ?");
      valores.push(ciudad);
    }

    if (campos.length === 0)
      return reject(new Error("No se enviaron campos a actualizar"));

    valores.push(id);

    db.query(
      `UPDATE proveedores SET ${campos.join(", ")} WHERE id = ?`,
      valores,
      (err) => {
        if (err) return reject(err);
        // Retornar el registro actualizado
        db.query(
          "SELECT * FROM proveedores WHERE id = ?",
          [id],
          (err2, rows) => {
            if (err2) return reject(err2);
            if (rows.length === 0)
              return reject(new Error("Proveedor no encontrado"));
            resolve(rows[0]);
          },
        );
      },
    );
  });
};

// —— MUTATION: Eliminar un proveedor ——————————
const eliminarProveedor = ({ id }) => {
  return new Promise((resolve, reject) => {
    db.query("DELETE FROM proveedores WHERE id = ?", [id], (err, result) => {
      if (err) return reject(err);
      if (result.affectedRows === 0)
        return reject(new Error("Proveedor no encontrado"));
      resolve(`Proveedor con id ${id} eliminado correctamente`);
    });
  });
};

// —— Exportar todos los resolvers ————————————
module.exports = {
  productos,
  producto,
  movimientos,
  proveedores,
  proveedor,
  crearProducto,
  registrarMovimiento,
  actualizarStock,
  eliminarProducto,
  crearProveedor,
  modificarProveedor,
  eliminarProveedor,
};
