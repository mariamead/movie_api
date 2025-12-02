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
 *     summary: Retrieve all watchlist items
 *     description: Retrieve all watchlist items in the system. Admins can see all users' watchlists.
 *     tags:
 *       - Watchlist
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Watchlists successfully retrieved
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/WatchlistArrayResponse'
 *       401:
 *         description: Unauthorized. Missing or invalid token.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Unauthorized: No token provided"
 *                 code:
 *                   type: string
 *                   example: "TOKEN_NOT_FOUND"
 *       403:
 *         description: Forbidden. Only admins can retrieve all watchlists.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Forbidden: Insufficient role"
 *                 code:
 *                   type: string
 *                   example: "INSUFFICIENT_ROLE"
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "An unexpected error occurred"
 *                 code:
 *                   type: string
 *                   example: "UNKNOWN_ERROR"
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
 *     summary: Retrieve all watchlists for a specific user
 *     description: Retrieve all watchlist items for a given username. Users can see their own watchlists, and admins can see any user's watchlists.
 *     tags:
 *       - Watchlist
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: username
 *         in: path
 *         required: true
 *         description: Username of the user whose watchlist is being retrieved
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
 *               $ref: '#/components/schemas/WatchlistArrayResponse'
 *       400:
 *         description: Missing or invalid username
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Username is required"
 *                 code:
 *                   type: string
 *                   example: "INVALID_PARAMS"
 *       403:
 *         description: Forbidden. User cannot access another user's watchlists without admin role.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Forbidden: Insufficient role"
 *                 code:
 *                   type: string
 *                   example: "INSUFFICIENT_ROLE"
 *       404:
 *         description: No watchlists found for the username
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "No watchlists found for this username"
 *                 code:
 *                   type: string
 *                   example: "NOT_FOUND"
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "An unexpected error occurred"
 *                 code:
 *                   type: string
 *                   example: "UNKNOWN_ERROR"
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
 *     description: Retrieve a single watchlist item by its unique ID. Only admins can access any watchlist.
 *     tags:
 *       - Watchlist
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: The unique ID of the watchlist entry
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Watchlist successfully retrieved
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/WatchlistResponse'
 *       400:
 *         description: Missing or invalid watchlist ID
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Watchlist ID is required"
 *                 code:
 *                   type: string
 *                   example: "INVALID_PARAMS"
 *       403:
 *         description: Forbidden. User does not have access to this watchlist
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Forbidden: Insufficient role"
 *                 code:
 *                   type: string
 *                   example: "INSUFFICIENT_ROLE"
 *       404:
 *         description: Watchlist not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Watchlist not found"
 *                 code:
 *                   type: string
 *                   example: "NOT_FOUND"
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "An unexpected error occurred"
 *                 code:
 *                   type: string
 *                   example: "UNKNOWN_ERROR"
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
 *     summary: Create a new watchlist entry
 *     description: Add a new movie or content to a user's watchlist. Only users with the roles "users" or "admin" can create watchlist entries.
 *     tags:
 *       - Watchlist
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/WatchlistCreateInput'
 *     responses:
 *       201:
 *         description: Watchlist created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/WatchlistResponse'
 *       400:
 *         description: Missing or invalid required fields
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Missing required fields"
 *                 code:
 *                   type: string
 *                   example: "INVALID_PARAMS"
 *       403:
 *         description: Forbidden. User does not have permission
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Forbidden: Insufficient role"
 *                 code:
 *                   type: string
 *                   example: "INSUFFICIENT_ROLE"
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "An unexpected error occurred"
 *                 code:
 *                   type: string
 *                   example: "UNKNOWN_ERROR"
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
 *     summary: Update a watchlist entry by ID
 *     description: Update the status or rating of a specific watchlist entry. Users can update their own entries, admins can update any entry.
 *     tags:
 *       - Watchlist
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: The ID of the watchlist entry to update
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/WatchlistUpdateInput'
 *     responses:
 *       200:
 *         description: Watchlist updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/WatchlistResponse'
 *       400:
 *         description: Missing or invalid fields for update
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Missing fields for update"
 *                 code:
 *                   type: string
 *                   example: "INVALID_PARAMS"
 *       403:
 *         description: Forbidden. User does not have permission to update this watchlist
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Forbidden: Insufficient role"
 *                 code:
 *                   type: string
 *                   example: "INSUFFICIENT_ROLE"
 *       404:
 *         description: Watchlist entry not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Watchlist not found"
 *                 code:
 *                   type: string
 *                   example: "NOT_FOUND"
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "An unexpected error occurred"
 *                 code:
 *                   type: string
 *                   example: "UNKNOWN_ERROR"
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
 *     summary: Delete a watchlist entry by ID
 *     description: Delete a specific watchlist entry. Users can delete their own entries; admins can delete any entry.
 *     tags:
 *       - Watchlist
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: The ID of the watchlist entry to delete
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Watchlist deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: string
 *                   nullable: true
 *                 message:
 *                   type: string
 *                   example: "Watchlist deleted successfully"
 *       400:
 *         description: Missing or invalid watchlist ID
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Missing watchlist ID"
 *                 code:
 *                   type: string
 *                   example: "INVALID_PARAMS"
 *       403:
 *         description: Forbidden. User does not have permission to delete this watchlist
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Forbidden: Insufficient role"
 *                 code:
 *                   type: string
 *                   example: "INSUFFICIENT_ROLE"
 *       404:
 *         description: Watchlist not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Watchlist not found"
 *                 code:
 *                   type: string
 *                   example: "NOT_FOUND"
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "An unexpected error occurred"
 *                 code:
 *                   type: string
 *                   example: "UNKNOWN_ERROR"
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