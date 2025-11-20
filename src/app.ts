import express, { Express } from "express";
import helmet from "helmet";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

// Event listeners
import "../src/api/v1/listeners/movieListener";
import "../src/api/v1/listeners/ratingListener";
import "../src/api/v1/listeners/userProfileListener";

import healthCheckRouter from "../src/api/v1/routes/healthCheckRoutes";
import movieRoutes from "../src/api/v1/routes/movieRoutes";
import watchlistRoutes from "../src/api/v1/routes/watchlistRoutes";
import userProfileRoutes from "../src/api/v1/routes/userProfileRoutes";
import userRoutes from "./api/v1/routes/userRoutes";
import adminRoutes from "./api/v1/routes/adminRoutes";
import errorHandler from "./api/v1/middleware/errorHandler";
import ratingsRoutes from "../src/api/v1/routes/ratingsRoutes";
import {
    accessLogger,
    errorLogger,
    consoleLogger,
} from "./api/v1/middleware/logger";
import { getHelmetConfig } from "../config/helmetConfig";
import { getCorsConfig } from "../config/corsConfig";
import setupSwagger from "../config/swagger";

// initial express
const app: Express = express();

app.use(helmet());
app.use(helmet(getHelmetConfig()));
app.use(cors());
app.use(cors(getCorsConfig()));
app.use(accessLogger);
app.use(errorLogger);
app.use(consoleLogger);


app.use(express.json());


app.use(healthCheckRouter); 
app.use("/api/v1/movies", movieRoutes);
app.use("/api/v1/watchlists", watchlistRoutes);
app.use("/api/v1/userProfiles", userProfileRoutes);
app.use("/api/v1/ratings", ratingsRoutes);
app.use("/api/v1/users", userRoutes);
app.use("/api/v1/admin", adminRoutes);

setupSwagger(app);

app.use(errorHandler);

export default app;