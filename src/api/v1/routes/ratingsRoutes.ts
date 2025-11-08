import express, { Router } from "express";
import { validateRequest } from "../middleware/validate";
import * as ratingsController from "../controllers/ratingsController";
import { ratingSchemas } from "../validations/ratingValidation";



const router: Router = express.Router();


router.get(
    "/",
    ratingsController.getAllRatings,
);


router.get(
    "/:id",
    validateRequest(ratingSchemas.getRatingById),
    ratingsController.getRatingById,
);

router.post(
    "/",
    validateRequest(ratingSchemas.create),
    ratingsController.createRating,
);

router.put(
    "/:id",
    validateRequest(ratingSchemas.update),
    ratingsController.updateRating,
);


router.delete(
    "/:id",
    validateRequest(ratingSchemas.delete),
    ratingsController.deleteRating
);

export default router;