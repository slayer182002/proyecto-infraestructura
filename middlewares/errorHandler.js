// Manejador global de middlewares Global

// Error que muestre en consola
function logErrors(err, req, res, next) {
  console.error(err);
  next(err); // Al enviarle el err entiende que es un middleware de error
}

// Funcion que detiene la ejecucion de un middleware y muestra lo que deberiamos
//hacer en una respuesta del JSON, siendo mas especifico
function errorHandler(err, req, res, next) {
  res.status(500).json({
      message: err.message,
      stack: err.stack
  });
}

// Para poder acceder a ambas funciones se debe de hacer la exportacion de ambas funciones
export { logErrors, errorHandler };
