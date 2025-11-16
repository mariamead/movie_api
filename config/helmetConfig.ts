import { HelmetOptions } from "helmet";

/**
 * Helmet configuration to secure HTTP headers.
 * 
 *  There is a shared base configuration between development and production
 * Development environment:
 *  - Base configuration
 *  - Disables HSTS
 * 
 * Production environment:
 *  - Enables HSTS with:
 *      - maxAge 1 year in seconds
 *      - To include sub domains
 *      - Allow preload
 *  - Frameguard set to deny to block clickjacking
 *  - ReferrerPolicy of 'no-referrer'.
 * 
 * @returns Helment configuration set to an environment
 */
export const getHelmetConfig = (): HelmetOptions => {
    const isDevelopment: boolean = process.env.NODE_ENV === "development";

    const baseConfig: HelmetOptions = {
        contentSecurityPolicy: false,
        // // always hide the server info
        noSniff: true,
    };

    if (isDevelopment) {
        return {
            ...baseConfig,
            // No HTTPS enforcement in development
            hsts: false,
        } as HelmetOptions;
    }

    // Production gets full security
    return {
        ...baseConfig,
        hsts: {
            // one year in seconds
            maxAge: 3153600,
            // this allows
            includeSubDomains: true,
            preload: true,
        },
        frameguard: { action: "deny" },
        referrerPolicy: { policy: "no-referrer" },
    } as HelmetOptions;
};