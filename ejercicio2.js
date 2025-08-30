// EJERCICIO 2
// Normalizar correo a minúsculas y verificar si es @gmail.com

let correo = "marilynargueta042@gmail.com"; // simula entrada del usuario
let correoNormalizado = correo.toLowerCase();
let esGmail = correoNormalizado.endsWith("@gmail.com");

console.log("Correo normalizado:", correoNormalizado);
console.log("¿Es un dominio válido (@gmail.com)?", esGmail ? "Sí" : "No");
