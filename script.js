const nombreProducto1 = "Laptop HP";
const precioProducto1 = 750.00;
let disponibleProducto1 = true;

const nombreProducto2 = "Mouse inalámbrico";
const precioProducto2 = 15.50;
let disponibleProducto2 = false;

console.log("");
console.log("Nombre:", nombreProducto1);
console.log("Precio:", precioProducto1);
console.log("Disponible en stock:", disponibleProducto1);

console.log("");
console.log("Nombre:", nombreProducto2);
console.log("Precio:", precioProducto2);
console.log("Disponible en stock:", disponibleProducto2);

const descuento = precioProducto1 * 0.15;
const precioFinal = precioProducto1 - descuento;

console.log("");
console.log("Precio original:", precioProducto1);
console.log("Dinero ahorrado (15%):", descuento);
console.log("Precio final con descuento:", precioFinal);