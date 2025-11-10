import express, { Router } from "express";
import { validateRequest } from "../middleware/validate";
import * as movieController from "../controllers/movieController";
import { movieSchema } from "../validations/movieValidation";

const router: Router = express.Router();

router.get("/", movieController.getAllMovies);

router.get(
    "/:id",
    validateRequest(movieSchema.getMovieById),
    movieController.getMovieById
);

router.post(
    "/",
    validateRequest(movieSchema.create),
    movieController.createMovie
);

router.put(
    "/:id",
    validateRequest(movieSchema.update),
    movieController.updateMovie
);

router.delete(
    "/:id",
    validateRequest(movieSchema.delete),
    movieController.deleteMovie
);

export default router;