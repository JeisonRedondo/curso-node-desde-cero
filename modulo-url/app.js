const miURL = new URL(
  "htttps://www.ejemplo.org/cursos/programacion?ordenar=vistas&nivel=1",
);

console.log(miURL.hostname); //www.ejemplo.org
console.log(miURL.pathname); ///cursos/programacion
console.log(miURL.searchParams);
console.log(miURL.searchParams.get("ordenar"));
