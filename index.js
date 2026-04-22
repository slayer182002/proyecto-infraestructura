// Importaciones necesarias
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import routerApi from './routes/rutas.js';
import { logErrors, errorHandler } from './middlewares/errorHandler.js';
import { initializeServices } from './services/services.js';
import setupSwagger from './swagger.js';

const app = express();
const port = 3030; // Puerto de tu servidor
initializeServices();

// Middleware para procesar JSON y CORS
app.use(express.json());
app.use(cors());

// Configuración de Swagger
setupSwagger(app);

// Conexión a MongoDB
mongoose
  .connect(
    'mongodb+srv://jerfjair8:infraestructura123@clusterinfra26.1owg551.mongodb.net/myDatabase?retryWrites=true&w=majority&appName=clusterinfra26',
  )
  .then(() => {
    console.log('Connection to MongoDB Successfully');

    // Configuración de rutas
    routerApi(app);

    // Middleware para manejo de errores
    app.use(logErrors);
    app.use(errorHandler);

    // Inicio del servidor
    app.listen(port, () =>
      console.log(
        `Server running on port [${port}] , URL : http://localhost:3030/api-docs`,
      ),
    );
  })
  .catch((err) =>
    console.error('Connection to MongoDB not Successfully:', err),
  );
