import express, { Router } from "express";
import { validateRequest } from "../middleware/validate";
import * as ratingsController from "../controllers/ratingsController";
import { ratingSchemas } from "../validations/ratingValidation";
import authenticate from "../middleware/authenticate";
import isAuthorized from "../middleware/authorize";
import { AuthorizationOptions } from "../models/authorizationOptions";



const router: Router = express.Router();

/**
 * @openapi
 * /api/v1/ratings:
 *   get:
 *     summary: Retrieve all ratings
 *     tags: [Ratings]
 *     responses:
 *       200:
 *         description: List of ratings retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: string
 *                       movieId:
 *                         type: string
 *                       username:
 *                         type: string
 *                       rating:
 *                         type: number
 *                       comment:
 *                         type: string
 *                       createdAt:
 *                         type: string
 *                       updatedAt:
 *                         type: string
 *                 message:
 *                   type: string
 *                   example: "Ratings retrieved successfully"
 */
router.get(
    "/",
    ratingsController.getAllRatings,
);

/**
 * @openapi
 * /api/v1/ratings/{id}:
 *   get:
 *     summary: Retrieve a rating by ID
 *     tags: [Ratings]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Unique ID of the rating
 *     responses:
 *       200:
 *         description: Rating retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                     movieId:
 *                       type: string
 *                     username:
 *                       type: string
 *                     rating:
 *                       type: number
 *                     comment:
 *                       type: string
 *                     createdAt:
 *                       type: string
 *                     updatedAt:
 *                       type: string
 *                 message:
 *                   type: string
 *                   example: "Rating retrieved successfully"
 *       400:
 *         description: Invalid or missing rating ID
 *       404:
 *         description: Rating not found
 */
router.get(
    "/:id",
    authenticate,
    isAuthorized({ 
        hasRole: ["admin", "moderator"],
    } as AuthorizationOptions),
    validateRequest(ratingSchemas.getRatingById),
    ratingsController.getRatingById,
);

/**
 * @openapi
 * /api/v1/ratings/userProfiles/{username}:
 *   get:
 *     summary: Retrieve all ratings for a specific username
 *     tags:
 *       - Ratings
 *     parameters:
 *       - name: username
 *         in: path
 *         required: true
 *         description: Username to retrieve ratings for
 *         schema:
 *           type: string
 *           minLength: 5
 *           maxLength: 26
 *     responses:
 *       200:
 *         description: Ratings retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Rating'
 *                 message:
 *                   type: string
 *                   example: "Ratings retrieved successfully"
 *       400:
 *         description: Missing or invalid username
 *       404:
 *         description: No ratings found for the username
 */
router.get(
    "/userProfiles/:username",
    authenticate,
    isAuthorized({
        hasRole: ["users", "admin", "moderator"]
    } as AuthorizationOptions),
    validateRequest(ratingSchemas.getAllRatingsByUsername),
    ratingsController.getAllRatingsByUsername
);

/**
 * @openapi
 * /api/v1/ratings:
 *   post:
 *     summary: Create a new rating
 *     tags: [Ratings]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - movieId
 *               - username
 *               - rating
 *             properties:
 *               movieId:
 *                 type: string
 *               username:
 *                 type: string
 *               rating:
 *                 type: number
 *                 description: Rating value (0–5 in 0.5 increments)
 *                 enum: [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5]
 *               comment:
 *                 type: string
 *                 description: Optional comment
 *             example:
 *               movieId: "abc123"
 *               username: "user001"
 *               rating: 4.5
 *               comment: "Great movie!"
 *     responses:
 *       201:
 *         description: Rating created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   $ref: '#/components/schemas/Rating'
 *                 message:
 *                   type: string
 *                   example: "Rating created successfully"
 *       400:
 *         description: Validation error
 */
router.post(
    "/",
    authenticate,
    isAuthorized({
        hasRole: ["users", "admin", "moderator"]
    } as AuthorizationOptions),
    validateRequest(ratingSchemas.create),
    ratingsController.createRating,
);

/**
 * @openapi
 * /api/v1/ratings/{id}:
 *   put:
 *     summary: Update a rating by ID
 *     tags: [Ratings]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Rating ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               rating:
 *                 type: number
 *                 description: Rating value (0–5 in 0.5 increments)
 *                 enum: [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5]
 *               comment:
 *                 type: string
 *                 description: Optional comment (5–600 characters)
 *             example:
 *               rating: 3.5
 *               comment: "Updated comment"
 *     responses:
 *       200:
 *         description: Rating updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                     movieId:
 *                       type: string
 *                     username:
 *                       type: string
 *                     rating:
 *                       type: number
 *                     comment:
 *                       type: string
 *                     createdAt:
 *                       type: string
 *                       format: date-time
 *                     updatedAt:
 *                       type: string
 *                       format: date-time
 *                 message:
 *                   type: string
 *                   example: "Rating updated successfully"
 *       400:
 *         description: Validation error or missing ID
 *       404:
 *         description: Rating not found
 */
router.put(
    "/:id",
    authenticate,
    isAuthorized({
        hasRole: ["users", "admin", "moderator"],
        allowSameUser: true,
    } as AuthorizationOptions),
    validateRequest(ratingSchemas.update),
    ratingsController.updateRating,
);

/**
 * @openapi
 * /api/v1/ratings/{id}:
 *   delete:
 *     summary: Delete a rating by ID
 *     tags: [Ratings]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Rating ID
 *     responses:
 *       200:
 *         description: Rating deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: string
 *                   nullable: true
 *                   example: null
 *                 message:
 *                   type: string
 *                   example: "Rating deleted successfully"
 *       400:
 *         description: Missing or invalid rating ID
 *       404:
 *         description: Rating not found
 */

router.delete(
    "/:id",
    authenticate,
    isAuthorized({
        hasRole: ["users", "admin", "moderator"],
        allowSameUser: true,
    } as AuthorizationOptions),
    validateRequest(ratingSchemas.delete),
    ratingsController.deleteRating
);

export default router;