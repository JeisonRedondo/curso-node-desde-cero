const fs = require("fs");
// Código para usar el fs.readFile()
// fs.readFile("index.html", "utf-8", (err, contenido) => {
//   if (err) {
//     throw err;
//   } else {
//     console.log(contenido);
//   }
// });

// fs.rename("index.html","main.html", (err) => {
//   if(err){
//     throw err;
//   }
//   console.log("Nombre cambiado exitosamente");
//
// })

// Agregar contenido al final de un archivo 

// fs.appendFile('index.html','<p>Hola Parce</p>',(err)=>{
//   if(err){
//   throw err;
//   }
//   console.log('Cambio Agregado.');
// })

// Reemplazar todo el contenido del archivo 

// fs.writeFile('index.html','Contenido Nuevo', (err) => {
//   if (err){
//     throw err;
//   }
//   console.log("contenido Reemplazado exitosamente.");
// });
 
//Eliminar archivos

fs.unlink('main.html',(err) => {
  if(err){
    throw err;
  }
  console.log("Archivo eliminado");
})
