import express, { Router } from "express";
import { validateRequest } from "../middleware/validate";
import * as movieController from "../controllers/movieController";
import { movieSchema } from "../validations/movieValidation";

const router: Router = express.Router();

/**
 * GET /api/v1/movies
 * Route to get all movies 
 */
router.get("/", movieController.getAllMovies);

/**
 * GET /api/v1/movies:id
 * Route to get a single movie by ID
 */
router.get(
    "/:id",
    validateRequest(movieSchema.getMovieById),
    movieController.getMovieById
);

/**
 * POST /api/v1/movies
 * Routes to create a new movie
 */
router.post(
    "/",
    validateRequest(movieSchema.create),
    movieController.createMovie
);

/**
 * PUT /api/v1/movies/:id
 * Route to update a movie by its ID
 */
router.put(
    "/:id",
    validateRequest(movieSchema.update),
    movieController.updateMovie
);

/**
 * DELETE /api/v1/movies/:id
 * Route to delete a movie by its ID
 */
router.delete(
    "/:id",
    validateRequest(movieSchema.delete),
    movieController.deleteMovie
);

export default router;