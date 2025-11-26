import Joi from "joi";
import { RequestSchema } from "../middleware/validate";



/**
 * @openapi
 * components:
 *   schemas:
 *     Rating:
 *       type: object
 *       required:
 *         - id
 *         - movieId
 *         - username
 *         - rating
 *       properties:
 *         id:
 *           type: string
 *           description: Unique ID of the rating
 *           example: rating123
 *         movieId:
 *           type: string
 *           description: ID of the rated movie
 *           example: abc123
 *         username:
 *           type: string
 *           description: "Username of the reviewer (5-26 alphanumeric characters)"
 *           example: johndoe
 *         rating:
 *           type: number
 *           format: float
 *           description: "Rating value between 0 and 5, allowed values: 0, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5"
 *           example: 4.5
 *         comment:
 *           type: string
 *           description: "Optional comment (5-600 characters)"
 *           example: Amazing movie!
 *         createdAt:
 *           type: string
 *           format: date-time
 *           description: "When the rating was created (read-only)"
 *           example: 2025-11-17T15:00:00.000Z
 */

export const ratingSchemas: Record<string, RequestSchema> = {

    create: {
        body: Joi.object({
            movieId: Joi.string().required().messages({
                "any.required": "Movie ID is required",
                "string.empty": "Movie ID cannot be empty",
            }),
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
            rating: Joi.number()
                .positive()
                .precision(1)
                .min(0)
                .max(5)
                .valid(0, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5)
                .required()
                .messages({
                "any.required": "Rating is required",
                "number.precision": "Rating must have no more than 1 decimal place",
                "number.min": "Rating must be at least 1",
                "number.max": "Rating cannot be more than 5",
                "any.only": "Rating must be one of the allowed "+
                    "values: 0, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5",
            }),
            comment: Joi.string().optional().min(5).max(600).messages({
                "string.min": "Comment must have more than 5 characters",
                "string.max": "Comment can only have a max characters of 600",
            }),
        }),
    },

    getRatingById: {
        params: Joi.object({
            id: Joi.string().required().messages({
                "any.required": "Rating ID is required",
                "string.empty": "Rating ID cannot be empty",
            }),
        }),
    },

    getAllRatingsByUsername: {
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
    
    update: {
        params: Joi.object({
            id: Joi.string().required().messages({
                "any.required": "Rating ID is required",
                "string.empty": "Rating ID cannot be empty",
            }),
        }),

        body: Joi.object({
            rating: Joi.number()
                .positive()
                .precision(1)
                .min(0)
                .max(5)
                .valid(0, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5)
                .required()
                .messages({
                "any.required": "Rating is required",
                "number.precision": "Rating must have no more than 1 decimal place",
                "number.min": "Rating must be at least 1",
                "number.max": "Rating cannot be more than 5",
                "any.only": "Rating must be one of the allowed "+
                    "values: 0, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5",
            }),
            comment: Joi.string().optional().min(5).max(600).messages({
                "string.min": "Comment must have more than 5 characters",
                "string.max": "Comment can only have a max characters of 600",
            }),
        }),
    },

    delete: {
        params: Joi.object({
            id: Joi.string().required().messages({
                "any.required": "Rating ID is required",
                "string.empty": "Rating ID cannot be empty",
            }),
        }),
    },
};