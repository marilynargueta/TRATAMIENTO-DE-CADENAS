// EJERCICIO 4
// Buscar la palabra "error" en un mensaje

let mensaje = "El sistema mostró un error al guardar los datos."; // simula entrada
let posicion = mensaje.toLowerCase().indexOf("error");

if (posicion !== -1) {
    console.log(`La palabra "error" aparece en la posición: ${posicion}`);
} else {
    console.log("La palabra 'error' no aparece en el mensaje.");
}
