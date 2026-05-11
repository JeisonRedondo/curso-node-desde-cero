const estatuspedido = () => {
  return Math.random() < 0.8;
};

const miPedidoDePizza = new Promise((resolve, reject) => {
  setTimeout(() => {
    if (estatuspedido()) {
      resolve("Pedido exitoso, su pizza esta en camino");
    } else {
      reject("Ocurrio un error, porfavor intente nuevamente");
    }
  }, 3000);
});
// Modificación para agregar catch()

miPedidoDePizza
  .then((mensajeDeConfirmacion) => {
    console.log(mensajeDeConfirmacion);
  })
  .catch((mensajeDeError) => {
    console.log(mensajeDeError);
  });
