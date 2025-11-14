import Joi from "joi";
import { RequestSchema } from "../middleware/validate";

/**
 * Watchlist schema organized by request type
 */
export const watchlistSchemas: Record<string, RequestSchema> = {
    // POST Create new Watchlist
    create: {
        body: Joi.object({
            username: Joi.string().required().messages({
                "any.required": "Username is required",
                "string.empty": "Username cannot be empty",
            }),
            title: Joi.string().required().messages({
                "any.required": "Title is required",
                "string.empty": "Title cannot be empty",
            }),
            status: Joi.string().optional().messages({
                "string.empty": "Status cannot be empty",
            }),
            rating: Joi.number().min(1).max(5).optional().messages({
                "number.base": "Rating must be a number between 1 and 5",
            }),
        }),
    },

    //GET - get Watchlist by User ID
    getAllWatchlistByUserId: {
        params: Joi.object({
            userId: Joi.string().required().messages({
                "any.required": "User ID is required",
                "string.empty": "User ID cannot be empty"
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
            status: Joi.string().optional().messages({
                "string.empty": "Status cannot be empty",
            }),
            rating: Joi.number().min(1).max(5).optional().messages({
                "number.base": "Rating must be a number between 1 and 5",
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