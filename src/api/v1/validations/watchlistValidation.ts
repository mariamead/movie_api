import Joi from "joi";
import { RequestSchema } from "../middleware/validate";

/**
 * @openapi
 * components:
 *   schemas:
 *
 *     WatchStatus:
 *       type: string
 *       description: Status of a movie on the watchlist
 *       enum:
 *         - watching
 *         - watched
 *         - dropped
 *
 *     Watchlist:
 *       type: object
 *       description: A movie watchlist item belonging to a specific user
 *       properties:
 *         id:
 *           type: string
 *           description: Auto-generated Firestore document ID
 *         username:
 *           type: string
 *           description: User who owns this watchlist entry
 *         title:
 *           type: string
 *           description: Title of the movie or content being tracked
 *         status:
 *           $ref: '#/components/schemas/WatchStatus'
 *         rating:
 *           type: number
 *           description: Optional user rating (0–5)
 *           minimum: 0
 *           maximum: 5
 *         createdAt:
 *           type: string
 *           format: date-time
 *           description: Timestamp when the watchlist entry was created
 *         updatedAt:
 *           type: string
 *           format: date-time
 *           nullable: true
 *           description: Timestamp when the watchlist entry was last updated
 *       required:
 *         - id
 *         - username
 *         - title
 *         - createdAt
 *
 *     WatchlistCreateInput:
 *       type: object
 *       description: Fields used when creating a new watchlist entry
 *       properties:
 *         username:
 *           type: string
 *           description: Username of the watchlist owner
 *         title:
 *           type: string
 *           description: Title of the movie or content
 *         status:
 *           $ref: '#/components/schemas/WatchStatus'
 *           description: Optional status of the watchlist item
 *         rating:
 *           type: number
 *           minimum: 0
 *           maximum: 5
 *           description: Optional rating of the movie
 *       required:
 *         - username
 *         - title
 *       example:
 *         username: johndoe
 *         title: "Inception"
 *         status: watching
 *         rating: 4
 *
 *     WatchlistUpdateInput:
 *       type: object
 *       description: Fields that can be updated in a watchlist entry
 *       properties:
 *         status:
 *           $ref: '#/components/schemas/WatchStatus'
 *         rating:
 *           type: number
 *           minimum: 0
 *           maximum: 5
 *       example:
 *         status: watched
 *         rating: 3
 *
 *     WatchlistResponse:
 *       type: object
 *       description: Wrapper for a single watchlist response
 *       properties:
 *         data:
 *           $ref: '#/components/schemas/Watchlist'
 *         message:
 *           type: string
 *           example: Watchlist retrieved successfully
 *
 *     WatchlistArrayResponse:
 *       type: object
 *       description: Wrapper for multiple watchlists
 *       properties:
 *         data:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/Watchlist'
 *         message:
 *           type: string
 *           example: Watchlists retrieved successfully
 *
 *     SuccessResponse:
 *       type: object
 *       properties:
 *         message:
 *           type: string
 *           example: Operation successful
 */
/**
 * Watchlist schema organized by request type
 */
export const watchlistSchemas: Record<string, RequestSchema> = {
    // POST Create new Watchlist
    create: {
        body: Joi.object({
            username: Joi.string()
                .alphanum()
                .min(5)
                .max(26)
                .required()
                .messages({
                    "any.required": "Username is required",
                    "string.empty": "Username cannot be empty",
                    "string.min": "Username should have a minimum length of 5",
                    "string.max": "Username should have a max length of 26",
            }),
            title: Joi.string().required().messages({
                "any.required": "Title is required",
                "string.empty": "Title cannot be empty",
            }),
            status: Joi.string().valid('watching', 'watched', 'dropped').optional().messages({
                "any.only": "Status must be one of watching, watched, dropped",
                "string.empty": "Status cannot be empty",
            }),
            rating: Joi.number()
                            .precision(1)
                            .min(0)
                            .max(5)
                            .valid(0, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5)
                            .optional()
                            .messages({
                            "number.precision": "Rating must have no more than 1 decimal place",
                            "number.min": "Rating must be at least 0",
                            "number.max": "Rating cannot be more than 5",
                            "any.only": "Rating must be one of the allowed "+
                                "values: 0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5",
            }),
        }),
    },

    //GET - get Watchlist by Username
    getAllWatchlistByUsername: {
        params: Joi.object({
            username: Joi.string()
                .alphanum()
                .min(5)
                .max(26)
                .required()
                .messages({
                    "any.required": "Username is required",
                    "string.empty": "Username cannot be empty",
                    "string.min": "Username should have a minimum length of 5",
                    "string.max": "Username should have a max length of 26",
            }),
        }),
    },

    //GET get Watchlist by ID
    getWatchlistById: {
        params: Joi.object({
            id: Joi.string().required().messages({
                "any.required": "ID is required",
                "string.empty": "ID cannot be empty"
            }),
        }),
    },

    //PUT - update Watchlist
    update: {
        params: Joi.object({
            id: Joi.string().required().messages({
                "any.required": "Watchlist ID is required",
                "string.empty": "Watchlist ID cannot be empty",
            }),
        }),

        body: Joi.object({
            status: Joi.string().valid('watching', 'watched', 'dropped').optional().messages({
                'any.only': 'Status must be one of watching, watched, dropped',
            }),
            rating: Joi.number()
                            .precision(1)
                            .min(0)
                            .max(5)
                            .valid(0, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5)
                            .optional()
                            .messages({
                            "number.precision": "Rating must have no more than 1 decimal place",
                            "number.min": "Rating must be at least 0",
                            "number.max": "Rating cannot be more than 5",
                            "any.only": "Rating must be one of the allowed "+
                                "values: 0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5",
            }),
        }),
    },

    //DELETE - Delete a Watchlist
    delete: {
        params: Joi.object({
            id: Joi.string().required().messages({
                "any.required": "Watchlist ID is required",
                "string.empty": "Watchlist ID cannot be empty",
            }),
        }),
    },
};