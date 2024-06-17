const fs = require ("fs");

// Este archivo es creado para probar las funciones 
// de fs en asíncrono 

console.log('Antes de leer index2.html');

const contenido = fs.readFileSync ('index2.html','utf-8');

console.log('Despues de leer el archivo',contenido);

fs.renameSync('index2.html','main2.html');

console.log('Despues de renombrar el archivo');

fs.appendFileSync('main2.html','<p>Esto esta siendo agregado en el archivo main2');

console.log('Despues de agregar en el archivo main2');

fs.writeFileSync('main2.html','Este es el contenido cambiado');

const contenido2 = fs.readFileSync ('main2.html','utf-8');

console.log(`Este es el nuevo contenido de main2: ${contenido2}`);

fs.unlinkSync('main2.html');
