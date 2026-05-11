function mostrarTema(tema) {
  console.log(`Estoy aprendiendo ${tema}`);
}
//mostrarTema("Node.js");

//setTimeout(mostrarTema, 1000, "Node.js");

function sumar(a, b) {
  console.log(a + b);
}

//setTimeout(sumar, 3000, 5, 6);
// Prueba con setImmediate

//console.log("Antes de setImmediate()");

//setImmediate(mostrarTema, "Node.js");

//console.log("Despues de setImmediate()");

// Prueba con setInterval

setInterval(mostrarTema, 1500, "Node,js");

setInterval(sumar, 1500, 3, 4);
