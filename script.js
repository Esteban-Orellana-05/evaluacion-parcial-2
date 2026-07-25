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

console.log("");
function clasificarEdad(edad) {
    if (edad < 18) {
        console.log("Edad " + edad + ": Menor de edad");
    } else if (edad <= 65) {
        console.log("Edad " + edad + ": Adulto");
    } else {
        console.log("Edad " + edad + ": Adulto mayor");
    }
}

clasificarEdad(15);
clasificarEdad(30);
clasificarEdad(70);