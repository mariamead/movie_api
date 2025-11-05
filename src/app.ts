import express, { Express } from "express";
import healthCheckRouter from "../src/api/v1/routes/healthCheckRoutes";

import dotenv from "dotenv";

dotenv.config();

// initial express
const app: Express = express();

app.use(express.json());

app.use(healthCheckRouter); 

export default app;