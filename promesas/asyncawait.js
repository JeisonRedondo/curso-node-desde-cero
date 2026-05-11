function ordenarProducto(producto) {
  return new Promise((resolve, reject) => {
    console.log(`Ordenando: ${producto} de JeisonPizzas`);
    setTimeout(() => {
      if (producto === "taza") {
        resolve("Ordenando una taza con el logo de JeisonPizzas");
      } else {
        reject("Este producto no esta disponible actualmente.");
      }
    }, 2000);
  });
}

function procesarPedido(respuesta) {
  return new Promise((resolve) => {
    console.log("Procesando respuesta...");
    console.log(`La respuesta fue "${respuesta}"`);
    setTimeout(() => {
      resolve("Gracias por su compra, vuelva pronto.");
    }, 4000);
  });
}

// ordenarProducto("lapiz")
//   .then((respuesta) => {
//     console.log("Respuesta recibida");
//     console.log(respuesta);
//     return procesarPedido(respuesta);
//   })
//   .then((respuestaProcesada) => {
//     console.log(respuestaProcesada);
//   })
//   .catch((error) => {
//     console.log(error);
//   });

//------------- Nuevo Código con async y await

async function realizarPedido(producto) {
  try {
    const respuesta = await ordenarProducto(producto);
    console.log("Respuesta recibida: ", respuesta);

    const respuestaProcesada = await procesarPedido(respuesta);
    console.log("Respuesta Procesada: ", respuestaProcesada);
  } catch (error) {
    console.log(error);
  }
}

realizarPedido("taza");
