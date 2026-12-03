db = db.getSiblingDB("tienda");

// B1. Mostrá los productos de la categoría 2 o 7, con el nombre y el precio únicamente, sin el _id.
db.productos.find({ categoria: 2 }, { nombre: 1, precio: 1, _id: 0 });

// B2. Mostrá los productos cuyo precio esté entre 100 y 300, incluidos los dos extremos.
db.productos.find({ precio: { $gte: 100, $lte: 500 } });

// B3. Mostrá los productos que no están activos.
db.productos.find({ $or: [{ activo: false }, { activo: { $exists: false } }] });

// B4. Mostrá los productos cuyo nombre empiece con la letra A o con la letra C.
db.productos.find({ nombre: /^[AC]/ });

// B5. Mostrá los productos que tienen el campo variantes.
db.productos.find({ variantes: { $exists: true } });

// B6. Encontrá los productos donde stock_minimo se cargó como texto en vez de número.
db.productos.find({ stock_minimo: { $type: "string" } });

// B7. Mostrá los 4 productos con más stock, con el nombre y el stock únicamente.
db.productos
  .find({}, { nombre: 1, stock: 1, _id: 0 })
  .sort({ stock: -1 })
  .limit(4);

// B8. Mostrá la segunda página de un listado ordenado por nombre ascendente, de 4 en 4.
db.productos.find().sort({ nombre: 1 }).skip(4).limit(4);

// B9. Mostrá los productos que tengan la etiqueta "organico" o la etiqueta "artesania".
db.productos.find({ etiquetas: { $in: ["organico", "artesania"] } });

// B10. Mostrá los productos cuyo array categorias tenga exactamente un elemento.
db.productos.find({ categorias: { $size: 1 } });

/* B11. Mostrá los productos con menos de 10 unidades en el almacén de La Paz. Escribí las dos versiones —sin
 $elemMatch y con$elemMatch— y anotá cuántos documentos devuelve cada una y por qué son distintas.*/
// Sin $elemMatch
db.productos.find({
  "inventario.almacen": "La Paz",
  "inventario.cantidad": { $lt: 10 },
});
// Con $elemMatch
db.productos.find({
  inventario: { $elemMatch: { almacen: "La Paz", cantidad: { $lt: 10 } } },
});

// B12. Mostrá los productos cuya primera categoría del array categorias sea 1.
db.productos.find({ categorias: 1 });

// B13. Mostrá los productos registrados durante el año 2025.
db.productos.find({
  registrado: {
    $gte: ISODate("2025-01-01T00:00:00.000Z"),
    $lt: ISODate("2026-01-01T00:00:00.000Z"),
  },
});

// B14. Averiguá cuántos productos están activos. Se pide el número, no la lista.
db.productos.countDocuments({ activo: true });

// B15. Mostrá los pedidos de la ciudad de Sucre cuyo total sea mayor a 300.
db.pedidos.find({
  ciudad: "Sucre",
  total: { $gt: 300 },
});

// B16. Mostrá los pedidos que incluyan el producto de código "ALM-005"
db.pedidos.find({
  "items.codigo": "ALM-005",
});

// B17. Mostrá los pedidos que tengan más de un ítem.
db.pedidos.find({ "items.1": { $exists: true } });

// B18. Mostrá la lista de clientes distintos que hicieron pedidos.
db.pedidos.distinct("cliente");

/* B19. Insertá un producto nuevo que tenga, como mínimo: un array de textos, un subdocumento y un array de
 subdocumentos. Los datos son de tu invención, pero tienen que ser coherentes con los demás productos.*/
db.productos.insertOne({
  codigo: "VEM-101",
  nombre: "Vinagre Manzanita 500 ml",
  precio: 21,
  stock: 36,
  stock_minimo: 6,
  activo: true,
  categoria: 2,
  etiquetas: ["Natural", "Culpina", "Artesanal"],
  medidas: {
    alto: 20,
    ancho: 7,
    unidad: "cm",
  },
  inventario: [
    {
      almacen: "Sucre",
      antidad: 18,
    },
    {
      almacen: "La Paz",
      cantidad: 18,
    },
  ],
});

// B20. Insertá tres productos más en una sola instrucción.
db.productos.insertMany([
  {
    codigo: "MDU-546",
    nombre: "Mermelada de uva 400g",
    precio: 15,
    stock: 30,
    stock_minimo: 4,
    activo: true,
    categoria: 5,
    etiquetas: ["Natural", "Artesanal"],
    inventario: [
      {
        almacen: "Sucre",
        antidad: 30,
      },
    ],
  },
  {
    codigo: "SCO-278",
    nombre: "Sal Cordillera 1kg",
    precio: 5,
    stock: 52,
    stock_minimo: 12,
    activo: true,
    categoria: 7,
    inventario: [
      {
        almacen: "Sucre",
        antidad: 52,
      },
    ],
  },
  {
    codigo: "LVQ-413",
    nombre: "Leche Vaquita 900 ml",
    precio: 20,
    stock: 45,
    stock_minimo: 10,
    activo: true,
    categoria: 8,
    etiquetas: ["Natural", "Reforzado"],
    inventario: [
      {
        almacen: "La Paz",
        cantidad: 45,
      },
    ],
  },
]);

// B21. Insertá un pedido con _id 7, de un cliente que no exista todavía, con dos ítems.
db.pedidos.insertOne({
  _id: 7,
  cliente: "Carlos Patzi",
  ciudad: "Sucre",
  estado: "enviado",
  items: [
    {
      codigo: "TEX-006",
      cantidad: 2,
      precio: 480,
    },
    {
      codigo: "ALM-011",
      cantidad: 5,
      precio: 60,
    },
  ],
  total: 1260,
  fecha: ISODate("2026-12-01T00:00:00.000Z"),
});

/* B22. Insertá un producto sin el campo precio. Después contá cuántos productos no tienen precio y explicá el número
 que sale.*/
db.productos.insertOne({
  codigo: "LDS-456",
  nombre: "Licor de Sandía 300 ml",
  stock: 66,
  stock_minimo: 10,
  activo: true,
  categoria: 8,
  etiquetas: ["Bebida", "Alcohol", "Artesanal"],
  medidas: {
    alto: 20,
    ancho: 5,
    unidad: "cm",
  },
  inventario: [
    {
      almacen: "Sucre",
      antidad: 33,
    },
    {
      almacen: "La Paz",
      cantidad: 33,
    },
  ],
});

db.productos.countDocuments({ precio: { $exists: false } });

// Contando los que no tienen precio
db.productos.countDocuments({ precio: { $exists: false } });

/* B23. Subí un 10 % el precio de los productos de la categoría 4. Después mirá el precio del poncho de vicuña (TEX-012)
 y explicá qué le pasó y por qué.*/
db.productos.updateMany({ categoria: 4 }, { $mul: { precio: 1.1 } });

/* B24. Pasá a "entregado" todos los pedidos que estén en "enviado", y dejales registrada la fecha de entrega con la
 hora del servidor. Una sola instrucción.*/
db.pedidos.updateMany(
  { estado: "enviado" },
  { $set: { estado: "entregado" }, $currentDate: { fecha_entrega: true } },
);

// B25. Agregá la etiqueta "liquidacion" a todos los productos inactivos, de manera que no se duplique si alguno ya la tuviera.
db.productos.updateMany(
  { activo: false },
  { $addToSet: { etiquetas: "liquidacion" } },
);

// B26. Borrá el campo stock_minimo únicamente en los productos donde está cargado como texto. Verificá después que no queda ninguno así.
db.productos.updateMany(
  { stock_minimo: { $type: "string" } },
  { $unset: { stock_minimo: "" } },
);

// B27. Agregá al café de los Yungas (ALM-011) un almacén nuevo: "Camiri" con 5 unidades, sin tocar los almacenes que ya tiene.
db.productos.updateOne(
  { codigo: "ALM-011" },
  { $push: { inventario: { almacen: "Camiri", cantidad: 5 } } },
);

// B28. Con una sola instrucción, actualizá el producto de código "BEB-030" si existe y creálo si no existe, con un nombre, precio 40 y stock 25.
db.productos.updateOne(
  { codigo: "BEB-030" },
  {
    $set: {
      nombre: "Jarra ceremonial",
      precio: 40,
      stock: 25,
    },
  },
  { upsert: true },
);

// B29. Contá cuántos pedidos están cancelados y recién después borralos. Entregá los dos comandos, en ese orden.
db.pedidos.countDocuments({ estado: "cancelado" });

db.pedidos.deleteMany({ estado: "cancelado" });

// B30. Eliminá un solo producto que tenga la etiqueta "textil". Ojo: hay más de uno, y el comando tiene que borrar exactamente uno.
db.productos.deleteOne({ etiquetas: "textil" });

// B31. Eliminá los productos con stock menor a 5.
db.productos.deleteMany({ stock: { $lt: 5 } });

// B32. Restaurá la base al punto de partida y verificá que quedaron 12 productos y 6 pedidos
load("seed.js");
