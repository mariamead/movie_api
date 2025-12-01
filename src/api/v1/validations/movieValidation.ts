import Joi from "joi";
import { RequestSchema } from "../middleware/validate";


/**
 * @openapi
 * components:
 *   schemas:
 *     Movie:
 *       type: object
 *       description: Movie details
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
 *
 *     MovieCreateInput:
 *       type: object
 *       description: Fields required to create a new movie
 *       properties:
 *         title:
 *           type: string
 *           description: Title of the movie
 *         description:
 *           type: string
 *           description: Description of the movie
 *         genre:
 *           type: string
 *           description: Genre of the movie
 *       required:
 *         - title
 *         - description
 *         - genre
 *       example:
 *         title: The Matrix
 *         description: A computer hacker learns about the true nature of his reality.
 *         genre: Sci-Fi
 *
 *     MovieUpdateInput:
 *       type: object
 *       description: Fields that can be updated in a movie
 *       properties:
 *         title:
 *           type: string
 *         description:
 *           type: string
 *         genre:
 *           type: string
 *       example:
 *         title: The Matrix Reloaded
 *         description: The saga continues...
 *         genre: Sci-Fi
 *
 *     MovieResponse:
 *       type: object
 *       description: Response wrapper for a single movie
 *       properties:
 *         data:
 *           $ref: '#/components/schemas/Movie'
 *         message:
 *           type: string
 *           example: Movie retrieved successfully
 *
 *     MovieArrayResponse:
 *       type: object
 *       description: Response wrapper for multiple movies
 *       properties:
 *         data:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/Movie'
 *         message:
 *           type: string
 *           example: Movies retrieved successfully
 *
 *     SuccessResponse:
 *       type: object
 *       properties:
 *         message:
 *           type: string
 *           example: Operation successful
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