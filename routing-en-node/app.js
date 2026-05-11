const http = require("http");
const cursos = require("./cursos");
const PUERTO = 3000;

const servidor = http.createServer((req, res) => {
  const { method } = req;

  switch (method) {
    case "GET":
      console.log(pathFilter(req.url));
      return manejarSolicitudGET(req, res);
    case "POST":
      return manejarSolicitudPOST(req, res);
    case "PUT":
      return manejarSolicitudPUT(req, res);
    case "DELETE":
      return manejarSolicitudDELETE(req, res);
    default:
      res.statusCode = 501;
      res.end(
        `El método usado no puede ser manejado por el servidor: ]${method}`,
      );
  }
});

servidor.listen(PUERTO, () => {
  console.log(
    `El servidor del parcero esta escuchando en el puerto ${PUERTO} ...`,
  );
});

function pathFilter(path) {
  const regex = /([\/]{1}\w+)/g;
  const buscandoURLs = path.match(regex);
  console.log(buscandoURLs);
  return buscandoURLs[1].replace("/", "");
}

function manejarSolicitudGET(req, res) {
  const path = req.url;
  res.writeHead(200, {
    "Content-Type": "application/json",
  });

  if (path === "/") {
    return res.end(
      "Bienvenidos parceros al primer servidor de este humilde commpa-ñero, estare creando tambien una API asi que nose muevan que ya vuelvo.",
    );
  } else if (path === "]/api/cursos") {
    return res.end(JSON.stringify(cursos.infoCursos));
  } else if (path === "/api/cursos/programacion") {
    return res.end(JSON.stringify(cursos.infoCursos.programacion));
  }
  res.statusCode = 404;
  return res.end("El recurso solicitado no existe ...");
}

function manejarSolicitudPOST(req, res) {
  const path = req.url;

  if (path === "/api/cursos/programacion") {
    let body = "";

    req.on("data", (contenido) => {
      body += contenido.toString();
    });

    req.on("end", () => {
      console.log(body);

      body = JSON.parse(body);
      res.end(
        'El servidor del parcero recibio uan solicitud POST para "/cursos/programacion"',
      );
    });

    res.statusCode = 200;
    //    return res.end('El servidor del parcero recibio uan solicitud POST para "/cursos/programacion"');
  }

  res.statusCode = 404;
  return res.end("El recurso solicitado no existe ...");
}

function manejarSolicitudPUT(req, res) {
  const path = req.url;

  if (path === "/api/cursos/programacion") {
    res.statusCode = 200;
    return res.end(
      'El servidor del parcero recibio una solicitud PUT para "/cursos/programacion"',
    );
  }
}

function manejarSolicitudDELETE(req, res) {
  const path = req.url;
  if (path === "/api/cursos/programacion") {
    res.statusCode = 200;
    return res.end(
      'El servidor del parcero recibio una solicitud DELETE para "/cursos/programacion"',
    );
  }
}
