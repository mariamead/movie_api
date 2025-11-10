import express, { Router } from "express";
import { validateRequest } from "../middleware/validate";
import * as ratingsController from "../controllers/ratingsController";
import { ratingSchemas } from "../validations/ratingValidation";



const router: Router = express.Router();

/**
 * GET /api/v1/ratings
 * Route to get all ratings
 */
router.get(
    "/",
    ratingsController.getAllRatings,
);

/**
 * GET /api/v1/ratings/:id
 * Route to get a rating by its ID
 */
router.get(
    "/:id",
    validateRequest(ratingSchemas.getRatingById),
    ratingsController.getRatingById,
);

/**
 * POST /api/v1/ratings
 * Route to create a new rating
 */
router.post(
    "/",
    validateRequest(ratingSchemas.create),
    ratingsController.createRating,
);

/**
 * PUT /api/v1/ratings/:id
 * Route to update a rating by its ID
 */
router.put(
    "/:id",
    validateRequest(ratingSchemas.update),
    ratingsController.updateRating,
);

/**
 * DELETE /api/v1/ratings/:id
 * Route to delete a rating by its ID
 */
router.delete(
    "/:id",
    validateRequest(ratingSchemas.delete),
    ratingsController.deleteRating
);

export default router;