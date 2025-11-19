import swaggerJsdoc, { Options } from "swagger-jsdoc";

const serverUrl: string =
    process.env.SWAGGER_SERVER_URL || "http://localhost:3000/api/v1";

const swaggerOptions: Options = {
    definition: {
        openapi: "3.1.0",
        info: {
            title: "Movie Application API Documentation",
            version: "1.0.0",
            description:
                "This is the API documentation for a movie application for watchlists and ratings for users",
        },
        servers: [
            {
                url: serverUrl,
                description: process.env.NODE_ENV,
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
    apis: ["./src/api/v1/routes/*.ts", "./src/api/v1/validations/*.ts"],
};


/**
 * A function to return the validated Swagger specification
 * @returns Returns validated Swagger specification in JSON format. 
 */
export const generateSwaggerSpec = (): object => {
    return swaggerJsdoc(swaggerOptions);
};