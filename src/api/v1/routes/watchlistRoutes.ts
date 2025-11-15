import express, { Router } from "express";
import { validateRequest } from "../middleware/validate";
import { watchlistSchemas } from "../validations/watchlistValidation";
import * as watchlistController from "../controllers/watchlistController";


const router: Router = express.Router();

/**
 * GET /api/v1/watchlists
 * Route to get all watchlists
 */
router.get(
    "/",
    watchlistController.getAllWatchlistItems
);

/**
 * GET /api/v1/watchlist/:userId
 * Route to get an watchlist array by its User ID
 */
router.get(
    "/userProfiles/:username",
    validateRequest(watchlistSchemas.getAllWatchlistByUsername),
    watchlistController.getAllWatchlistByUsername
);

/**
 * GET /api/v1/watchlist/:id
 * Route to get a watchlist by its ID
 */
router.get(
    "/:id",
    validateRequest(watchlistSchemas.getWatchlistById),
    watchlistController.getWatchlistById
);

/**
 * POST /api/v1/watchlist
 * Route to create a watchlist
 */
router.post(
    "/",
    validateRequest(watchlistSchemas.create),
    watchlistController.createWatchlist
);

/**
 * PUT /api/v1/watchlist/:id
 * Route to update a watchlist by its ID
 */
router.put(
    "/:id",
    validateRequest(watchlistSchemas.update),
    watchlistController.updateWatchlist
);

/**
 * DELETE /api/v1/watchlist/:id
 * Route to delete a watchlist by its ID
 */
router.delete(
    "/:id",
    validateRequest(watchlistSchemas.delete),
    watchlistController.deleteWatchlist
);

export default router;