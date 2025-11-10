import express, { Router } from "express";
import { validateRequest } from "../middleware/validate";
import { userProfileSchemas } from "../validations/userProfileValidation";
import * as userProfileController from "../controllers/userProfileController";


const router: Router = express.Router();

/**
 * GET /api/v1/userProfile
 * Route to get all userProfiles
 */
router.get(
    "/",
    userProfileController.getAllUserProfiles
);

/**
 * GET /api/v1/userProfile/:id
 * Route to get a userProfile by its ID
 */
router.get(
    "/:id",
    validateRequest(userProfileSchemas.getUserProfileById),
    userProfileController.getUserProfileById
);

/**
 * POST /api/v1/userProfile/:id
 * Route to create a new userProfile
 */
router.post(
    "/",
    validateRequest(userProfileSchemas.create),
    userProfileController.getAllUserProfiles
);

/**
 * PUT /api/v1/userProfile/:id
 * Route to update a userProfile by its ID
 */
router.put(
    "/:id",
    validateRequest(userProfileSchemas.update),
    userProfileController.getAllUserProfiles
);

/**
 * DELETE /api/v1/userProfile/:id
 * Route to delete a userProfile by its ID
 */
router.delete(
    "/:id",
    validateRequest(userProfileSchemas.delete),
    userProfileController.getAllUserProfiles
);

export default router;