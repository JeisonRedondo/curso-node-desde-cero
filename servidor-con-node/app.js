const http = require("http");
const puerto = 3000;

const servidor = http.createServer((req, res) => {
  res.end("Hola Mundo");
});

servidor.listen(puerto, () => {
  console.log(
    `El servidor del Jeison esta escuchando en el  http://localhost:${puerto} parce ...`,
  );
});
