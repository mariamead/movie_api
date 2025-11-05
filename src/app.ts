import express, { Express } from "express";

import dotenv from "dotenv";

dotenv.config();

import healthCheckRouter from "../src/api/v1/routes/healthCheckRoutes";
import movieRoutes from "../src/api/v1/routes/movieRoutes";

// initial express
const app: Express = express();

app.use(express.json());



app.use(healthCheckRouter); 
app.use("/api/v1/movies", movieRoutes);


export default app;