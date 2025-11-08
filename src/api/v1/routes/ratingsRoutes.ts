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
);

router.post(
    "/",
    validateRequest(ratingSchemas.create),
);

router.put(
    "/:id",
    validateRequest(ratingSchemas.update),
);


router.delete(
    "/:id",
    validateRequest(ratingSchemas.delete),
);