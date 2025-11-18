import express, { Express } from "express";
import helmet from "helmet";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

import healthCheckRouter from "../src/api/v1/routes/healthCheckRoutes";
import movieRoutes from "../src/api/v1/routes/movieRoutes";
import watchlistRoutes from "../src/api/v1/routes/watchlistRoutes";
import userProfileRoutes from "../src/api/v1/routes/userProfileRoutes";
import ratingsRoutes from "../src/api/v1/routes/ratingsRoutes";
import { getHelmetConfig } from "../config/helmetConfig";
import { getCorsConfig } from "../config/corsConfig";
import setupSwagger from "../config/swagger";

// initial express
const app: Express = express();

app.use(helmet());
app.use(helmet(getHelmetConfig()));
app.use(cors());
app.use(cors(getCorsConfig()));

app.use(express.json());



app.use(healthCheckRouter); 
app.use("/api/v1/movies", movieRoutes);
app.use("/api/v1/watchlists", watchlistRoutes);
app.use("/api/v1/userProfiles", userProfileRoutes);
app.use("/api/v1/ratings", ratingsRoutes);

setupSwagger(app);

export default app;