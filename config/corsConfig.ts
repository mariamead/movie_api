import { CorsOptions } from "cors";

/**
 * Gets the CORS configuration for the Server
 * 
 * Development environment:
 *  - Allows all origins 
 *  - Enables credentials 
 * 
 * non-development environment:
 *  -Restricts to only allowed origins from ALLOWED_ORIGINS from the .env
 * variable
 *  - Enables credentials
 *  - Restricts to methods GET, POST, PUT and DELETE
 *  - Restricts allowed headers to content-type and authorization
 * 
 * @returns The tailored CORS configuration
 */
export const getCorsConfig = (): CorsOptions => {
    const isDevelopment: boolean = process.env.NODE_ENV === "development";

    if (isDevelopment) {
        // allow all origins in development for easy testing
        return {
            origin: true,
            credentials: true,
        } as CorsOptions;
    }

    // we'll be more strict outside of development
    return {
        origin: process.env.ALLOWED_ORIGINS?.split(",") || [],
        credentials: true,
        methods: ["GET", "POST", "PUT", "DELETE"],
        allowedHeaders: ["Content-Type", "Authorization"],
    } as CorsOptions;
};