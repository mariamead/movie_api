import express, { Router, Request, Response } from "express";
import { HealthCheckResponse } from "../models/healthCheckModel";

const router: Router = express.Router();


/**
 * Health check endpoint that returns server status information
 * @returns JSON response with server health metrics
 */
router.get("/api/v1/health", (req: Request, res: Response) => {
    const healthData: HealthCheckResponse = {
        status: "OK",
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
        version: "1.0.0",
    };

    res.json(healthData);
});

export default router;