import express, { Router } from "express";
import { validateRequest } from "../middleware/validate";
import { watchlistSchemas } from "../validations/watchlistValidation";
import * as watchlistController from "../controllers/watchlistController";
import authenticate from "../middleware/authenticate";
import isAuthorized from "../middleware/authorize";
import { AuthorizationOptions } from "../models/authorizationOptions";


const router: Router = express.Router();

/**
 * @openapi
 * /api/v1/watchlists:
 *   get:
 *     summary: Retrieve all watchlists
 *     tags:
 *       - Watchlist
 *     responses:
 *       200:
 *         description: Watchlists successfully retrieved
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Watchlist'
 */
router.get(
    "/",
    authenticate,
    isAuthorized({ 
        hasRole: ["admin"],
        allowSameUser: true,
    } as AuthorizationOptions),
    watchlistController.getAllWatchlistItems
);

/**
 * @openapi
 * /api/v1/watchlists/userProfiles/{username}:
 *   get:
 *     summary: Retrieve all watchlists for a specific username
 *     tags:
 *       - Watchlist
 *     parameters:
 *       - name: username
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *           minLength: 5
 *           maxLength: 26
 *     responses:
 *       200:
 *         description: Watchlists retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Watchlist'
 *       400:
 *         description: Missing or invalid username
 *       404:
 *         description: No watchlists found for the username
 */
router.get(
    "/userProfiles/:username",
    authenticate,
    isAuthorized({
        hasRole: ["users", "admin" ],
        allowSameUser: true,
    } as AuthorizationOptions),
    validateRequest(watchlistSchemas.getAllWatchlistByUsername),
    watchlistController.getAllWatchlistByUsername
);

/**
 * @openapi
 * /api/v1/watchlists/{id}:
 *   get:
 *     summary: Retrieve a watchlist by its ID
 *     tags:
 *       - Watchlist
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Watchlist successfully retrieved
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Watchlist'
 *       400:
 *         description: Missing watchlist ID
 *       404:
 *         description: Watchlist not found
 */
router.get(
    "/:id",
    authenticate,
    isAuthorized({ hasRole: ["admin"]} as AuthorizationOptions),
    validateRequest(watchlistSchemas.getWatchlistById),
    watchlistController.getWatchlistById
);

/**
 * @openapi
 * /api/v1/watchlists:
 *   post:
 *     summary: Create a new watchlist
 *     tags: [Watchlist]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - username
 *               - title
 *               - status
 *             properties:
 *               username:
 *                 type: string
 *               title:
 *                 type: string
 *               status:
 *                 type: string
 *               rating:
 *                 type: number
 *     responses:
 *       201:
 *         description: Watchlist created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Watchlist'
 *       400:
 *         description: Missing or invalid required fields
 */
router.post(
    "/",
    authenticate,
    isAuthorized({
        hasRole: ["users", "admin"]
    } as AuthorizationOptions),
    validateRequest(watchlistSchemas.create),
    watchlistController.createWatchlist
);

/**
 * @openapi
 * /api/v1/watchlists/{id}:
 *   put:
 *     summary: Update a watchlist by its ID
 *     tags: [Watchlist]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - status
 *               - rating
 *             properties:
 *               status:
 *                 type: string
 *               rating:
 *                 type: number
 *     responses:
 *       200:
 *         description: Watchlist updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Watchlist'
 *       400:
 *         description: Missing fields for update (status or rating)
 *       404:
 *         description: Watchlist not found
 */
router.put(
    "/:id",
    authenticate,
    isAuthorized({
        hasRole: ["users", "admin"],
        allowSameUser: true,
    } as AuthorizationOptions),
    validateRequest(watchlistSchemas.update),
    watchlistController.updateWatchlist
);

/**
 * @openapi
 * /api/v1/watchlists/{id}:
 *   delete:
 *     summary: Delete a watchlist by its ID
 *     tags: [Watchlist]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Watchlist deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Watchlist'
 *               
 *       400:
 *         description: Missing watchlist ID
 *         
 *       404:
 *         description: Watchlist not found
 *         
 */

router.delete(
    "/:id",
    authenticate,
    isAuthorized({
        hasRole: ["users", "admin"],
        allowSameUser: true,
    } as AuthorizationOptions),
    validateRequest(watchlistSchemas.delete),
    watchlistController.deleteWatchlist
);

export default router;