import express, { Router } from "express";
import { validateRequest } from "../middleware/validate";
import { watchlistSchemas } from "../validations/watchlistValidation";
import * as watchlistController from "../controllers/watchlistController";


const router: Router = express.Router();

router.get(
    "/",
    watchlistController.getAllWatchlistItems
);

router.get(
    "/userProfiles/:username",
    validateRequest(watchlistSchemas.getAllWatchlistByUsername),
    watchlistController.getAllWatchlistByUsername
);

router.get(
    "/:id",
    validateRequest(watchlistSchemas.getWatchlistById),
    watchlistController.getWatchlistById
);

router.post(
    "/",
    validateRequest(watchlistSchemas.create),
    watchlistController.createWatchlist
);

router.put(
    "/:id",
    validateRequest(watchlistSchemas.update),
    watchlistController.updateWatchlist
);

router.delete(
    "/:id",
    validateRequest(watchlistSchemas.delete),
    watchlistController.deleteWatchlist
);

export default router;