import express from 'express';
import swaggerUI from 'swagger-ui-express';
import swaggerJsDoc from 'swagger-jsdoc';

const app = express();


const swaggerSpec = swaggerJsdoc(options);

// Serve Swagger UI
app.listen(3000, () => {
  console.log('Swagger UI at http://localhost:3000/api-docs');
});