// EJERCICIO 1
// Pedir nombre completo, eliminar espacios al inicio/final y contar caracteres sin espacios

let nombre = "   Patricia Esmeralda Sánchez Guevara   "; // simula entrada del usuario
let nombreLimpio = nombre.trim(); // elimina espacios al inicio y final
let caracteresSinEspacios = nombreLimpio.replace(/\s+/g, "").length;

console.log("Nombre ingresado (limpio):", nombreLimpio);
console.log("Cantidad de caracteres (sin espacios):", caracteresSinEspacios);
