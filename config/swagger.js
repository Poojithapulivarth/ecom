const swaggerJSDoc = require("swagger-jsdoc");

// ✅ Swagger configuration
const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "E-Commerce API",
      version: "1.0.0",
      description: "API documentation for your Node.js + Express + Sequelize + Mongoose project",
    },
    servers: [
      {
        url: "http://localhost:5000",
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
    },
    security: [
      {
        bearerAuth: [],
      },
    ],
  },
  apis: ["./routes/*.js"], // ✅ scans all route files for @swagger comments
};

const swaggerSpec = swaggerJSDoc(options);

module.exports = swaggerSpec;
