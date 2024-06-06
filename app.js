const { saludar, saludarHolaMundo } = require("./saludos.js");

console.log(saludar("Jeison"));
console.log(saludarHolaMundo());

console.warn("Ocurrio un error ...");

console.error(new Error("Este si que es un error grave"));
