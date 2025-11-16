import Joi from "joi";
import { RequestSchema } from "../middleware/validate";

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
            status: Joi.string().optional().messages({
                "string.empty": "Status cannot be empty",
            }),
            rating: Joi.number().min(1).max(5).optional().messages({
                "number.base": "Rating must be a number between 1 and 5",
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