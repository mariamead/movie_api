import Joi from "joi";
import { RequestSchema } from "../middleware/validate";


export const ratingSchemas: Record<string, RequestSchema> = {

    create: {
        body: Joi.object({
            movieId: Joi.string().required().messages({
                "any.required": "Movie ID is required",
                "string.empty": "Movie ID cannot be empty",
            }),
            username: Joi.string().required().messages({
                "any.required": "Username is required",
                "string.empty": "Username cannot be empty",
            }),
            rating: Joi.number()
                .positive()
                .precision(1)
                .min(1)
                .max(5)
                .valid(1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5)
                .required()
                .messages({
                "any.required": "Rating is required",
                "number.precision": "Rating must have no more than 1 decimal place",
                "number.min": "Rating must be at least 1",
                "number.max": "Rating cannot be more than 5",
                "any.only": "Rating must be one of the allowed "+
                    "values: 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5",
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
                .min(1)
                .max(5)
                .valid(1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5)
                .required()
                .messages({
                "any.required": "Rating is required",
                "number.precision": "Rating must have no more than 1 decimal place",
                "number.min": "Rating must be at least 1",
                "number.max": "Rating cannot be more than 5",
                "any.only": "Rating must be one of the allowed "+
                    "values: 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5",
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