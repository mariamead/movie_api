import express, { Router } from "express";
import { validateRequest } from "../middleware/validate";
import { userProfileSchemas } from "../validations/userProfileValidation";
import * as userProfileController from "../controllers/userProfileController";


const router: Router = express.Router();

router.get(
    "/",
    userProfileController.getAllUserProfiles
);

router.get(
    "/:id",
    validateRequest(userProfileSchemas.getUserProfileById),
    userProfileController.getUserProfileById
);

router.post(
    "/",
    validateRequest(userProfileSchemas.create),
    userProfileController.getAllUserProfiles
);

router.put(
    "/:id",
    validateRequest(userProfileSchemas.update),
    userProfileController.getAllUserProfiles
);

router.delete(
    "/:id",
    validateRequest(userProfileSchemas.delete),
    userProfileController.getAllUserProfiles
);

export default router;