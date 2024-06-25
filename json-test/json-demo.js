//Esta era la ejecución para cargar 
//la información del archivo json 
// const curso = require("./curso.json");
//
// console.log(curso.titulo);

let infoCurso = {
  "titulo":"Aprende Node.js",
  "numVistas":45642,
  "numnLikes":21123,
  "temas":[
    "Javascript",
    "Node.js"
  ],
  "esPublico":true
};

// Objeto => Cadena de caracteres 
//Cadena de caracteres en formato JSON 

let infoCursoJSON = JSON.stringify(infoCurso);

console.log("Imprimiendo infocurso: ",infoCursoJSON);
console.log("imprimiendo tipo de infoCurso: ",typeof infoCursoJSON);


// Cadena de caracteres => Objeto 
let infoCursoObjeto = JSON.parse(infoCursoJSON);

console.log("Imprimiendo infocursoObjeto: ",infoCursoObjeto);
console.log("imprimiendo tipo de infoCursoObjeto: ",typeof infoCursoObjeto);

