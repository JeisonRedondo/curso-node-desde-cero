const http = require("http");
const PUERTO = 3000;

const servidor = http.createServer((req, res) => {
  res.end("Hola parc.. Hola Jeison");
});

servidor.listen(PUERTO, () => {
  console.log(`El servidor escucha en el puerto ${PUERTO} ...`);
});
