const http = require("http");
const puerto = 3000;

const servidor = http.createServer((req, res) => {
  console.log("===> res (respuesta)");
  console.log(res.statusCode); //200 ok

  res.setHeader("content-type", "application/json");
  console.log(res.getHeaders());

  res.end("Hola Jeison Parce");
});

servidor.listen(puerto, () => {
  console.log(
    `El servidor del parcero esta escuchando en el super puerto ${puerto}...`,
  );
});
