// Swagger hace lo que ThunderClient de manera mas profesional desde el navegador con interfaz grafica
import swaggerJSDoc from "swagger-jsdoc"
import swaggerUi from "swagger-ui-express"

//Configuración de Swagger
const swaggerDefinition = {
  openapi: '3.0.0',
  info: {
    title: 'Documentación de la API',
    version: '1.0.0',
    description: 'Documentación de la API con Swagger'
  },
  servers: [
    {
      url: 'http://localhost:3030',
      description: 'Servidor de Desarrollo'
    }
  ]
};

//Opciones de configuración
const options = {
  swaggerDefinition,
  apis: ['./routes/*.js']
};

//Instancia de objeto Swagger para JS
const swaggerSpec = swaggerJSDoc(options);

function setupSwagger(app){
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec))
}

export default setupSwagger;
