const http = require("http");
const cursos = require("./cursos");
const PUERTO = 3000;

const servidor = http.createServer((req, res) => {
  const { method } = req;

  switch (method) {
    case "GET":
      return manejarSolicitudGET(req, res);
    case "POST":
      return manejarSolicitudPOST(req, res);
    case "PUT":
      return manejarSolicitudPUT(req, res);
    case "DELETE":
      return manejarSolicitudDELETE(req, res);
    default:
      console.log(
        `El método usado no puede ser manejado por el servidor: ]${method}`,
      );
  }
});

servidor.listen(PUERTO, () => {
  console.log(
    `El servidor del parcero esta escuchando en el puerto ${PUERTO} ...`,
  );
});

function manejarSolicitudGET(req, res) {
  const path = req.url;

  if (path === "/") {
    res.statusCode = 200;
    return res.end(
      "Bienvenidos parceros al primer servidor de este humilde commpa-ñero, estare creando tambien una API asi que nose muevan que ya vuelvo.",
    );
  } else if (path === "/cursos") {
    res.statusCode = 200;
    return res.end(JSON.stringify(cursos.infoCursos));
  } else if (path === "/cursos/programacion") {
    res.statusCode = 200;
    return res.end(JSON.stringify(cursos.infoCursos.programacion));
  }
  res.statusCode = 404;
  return res.end("El recurso solicitado no existe ...");
}

function manejarSolicitudPOST(req, res) {
  const path = req.url;

  if (path === "/cursos/programacion") {
    res.statusCode = 200;
    return res.end(
      'El servidor del parcero recibio uan solicitud POST para "/cursos/programacion"',
    );
  }
}

function manejarSolicitudPUT(req, res) {
  const path = req.url;

  if (path === "/cursos/programacion") {
    res.statusCode = 200;
    return res.end(
      'El servidor del parcero recibio una solicitud PUT para "/cursos/programacion"',
    );
  }
}

function manejarSolicitudDELETE(req, res) {
  const path = req.url;
  if (path === "/cursos/programacion") {
    res.statusCode = 200;
    return res.end(
      'El servidor del parcero recibio una solicitud DELETE para "/cursos/programacion"',
    );
  }
}
