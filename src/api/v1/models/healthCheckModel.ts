/**
 * Interface for the health check response of the server
 */
export interface HealthCheckResponse {
    status: string;
    uptime: number;
    timestamp: string;
    version: string;
}