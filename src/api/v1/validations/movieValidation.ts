import Joi from "joi";
import { RequestSchema } from "../middleware/validate";


/**
 * @openapi
 * components:
 *   schemas:
 *     Movie:
 *       type: object
 *       required:
 *         - id
 *         - title
 *         - description
 *         - genre
 *       properties:
 *         id:
 *           type: string
 *           description: Unique ID of the movie
 *           example: movie123
 *         title:
 *           type: string
 *           description: Title of the movie
 *           example: The Matrix
 *         description:
 *           type: string
 *           description: Description of the movie
 *           example: A computer hacker learns about the true nature of his reality.
 *         genre:
 *           type: string
 *           description: Genre of the movie
 *           example: Sci-Fi
 *         rating:
 *           type: number
 *           description: Average rating of the movie
 *           example: 4.5
 *         createdAt:
 *           type: string
 *           format: date-time
 *           description: When the movie was added
 *           example: 2025-11-17T15:00:00.000Z
 */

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