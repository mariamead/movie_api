import Joi from "joi";
import { RequestSchema } from "../middleware/validate";



export const movieSchema: Record<string, RequestSchema> = {
    // POST /api/v1/movies - create new Movie
    create: {
        body: Joi.object({
            title: Joi.string().required().messages({
                "any.required": "Title is required",
                "string.empty": "Title cannot be empty",
            }),
            description: Joi.string().required().messages({
                "any.required": "Description is required",
                "string.empty": "Description cannot be empty",
            }),
            genre: Joi.string().required().messages({
                "any.required": "Genre is required",
                "string.empty": "Genre cannot be empty",
            }),
        }),
    },

    //GET - get Movie by ID
    getMovieById: {
        params: Joi.object({
            id: Joi.string().required().messages({
                "any.required": "Movie ID is required",
                "string.empty": "Movie ID cannot be empty",
            }),
        }),
    },

    //PUT - update Movie
    update: {
        params: Joi.object({
            id: Joi.string().required().messages({
                "any.required": "Movie ID is required",
                "string.empty": "Movie ID cannot be empty",
            }),
        }),
        body: Joi.object({
            title: Joi.string().optional().messages({
                "string.empty": "Title cannot be empty",
            }),
            description: Joi.string().optional().messages({
                "string.empty": "Description cannot be empty",
            }),
            genre: Joi.string().optional().messages({
                "string.empty": "Genre cannot be empty",
            }),
        }),
    },

    //DELETE -delete Movie by ID
    delete: {
        params: Joi.object({
            id: Joi.string().required().messages({
                "any.required": "Movie ID is required",
                "string.empty": "Movie ID cannot be empty",
            }),
        }),
    },

};