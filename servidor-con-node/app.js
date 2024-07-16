const http = require("http");
const puerto = 3000;

const servidor = http.createServer((req, res) => {
  console.log("===> req (solicitud)");
  console.log(req.url);
  console.log(req.method);
  console.log(req.headers);

  res.end("Hola Jeison Parce");
});

servidor.listen(puerto, () => {
  console.log(
    `El servidor del parcero esta escuchando en el super puerto ${puerto}...`,
  );
});
