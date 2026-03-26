// schema/typeDefs.js
const { buildSchema } = require("graphql");

const schema = buildSchema(`
  # — Enum para tipo de movimiento ————————————
  enum TipoMovimiento {
    ENTRADA
    SALIDA
  }

  # — Tipos de datos ——————————————————————
  type Producto {
    id:           Int
    nombre:       String
    categoria:    String
    stock_actual: Int
    precio:       Float
    movimientos:  [Movimiento]    # Relación 1 a muchos
  }

  type Proveedor {
    id:       Int
    nombre:   String
    telefono: String
    ciudad:   String
  }

  type Movimiento {
    id:          Int
    producto_id: Int
    tipo:        String
    cantidad:    Int
    fecha:       String
    observacion: String
    producto:    Producto          # Relación anidada al producto
  }

  # — Inputs ——————————————————————————————
  input ProductoInput {
    nombre:    String!
    categoria: String!
    stock_actual: Int
    precio:    Float!
  }

  input ProductoUpdateInput {
    nombre:    String
    categoria: String
    precio:    Float
  }

  input MovimientoInput {
    producto_id: Int!
    tipo:        String!
    cantidad:    Int!
    fecha:       String!
    observacion: String
  }

  input ProveedorInput {
    nombre:   String!
    telefono: String
    ciudad:   String
  }

  input ProveedorUpdateInput {
    nombre:   String
    telefono: String
    ciudad:   String
  }

  # — Queries (consultas) ————————————————————
  type Query {
    productos:                        [Producto]      # Listar todos los productos
    producto(id: Int!):               Producto        # Producto con sus movimientos
    movimientos(producto_id: Int!):   [Movimiento]    # Movimientos filtrados por producto
    proveedores:                      [Proveedor]     # Listar todos los proveedores
    proveedor(id: Int!):              Proveedor       # Obtener un proveedor por ID
  }

  # — Mutations (escritura) ——————————————————
  type Mutation {
    crearProducto(input: ProductoInput!):                              Producto
    registrarMovimiento(input: MovimientoInput!):                      Movimiento
    actualizarStock(id: Int!, stock_actual: Int!):                     Producto
    eliminarProducto(id: Int!):                                        String
    crearProveedor(input: ProveedorInput!):                            Proveedor
    modificarProveedor(id: Int!, input: ProveedorUpdateInput!):        Proveedor
    eliminarProveedor(id: Int!):                                       String
  }
`);

module.exports = schema;
