import express, { Router } from "express";
import { validateRequest } from "../middleware/validate";
import * as movieController from "../controllers/movieController";
import { movieSchema } from "../validations/movieValidation";
import authenticate from "../middleware/authenticate";
import isAuthorized from "../middleware/authorize";
import { AuthorizationOptions } from "../models/authorizationOptions";

const router: Router = express.Router();

/**
 * @openapi
 * /api/v1/movies:
 *   get:
 *     summary: Retrieve all movies
 *     tags: [Movies]
 *     responses:
 *       200:
 *         description: List of movies retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Movie'
 *                 message:
 *                   type: string
 *                   example: "Movies retrieved successfully"
 */
router.get("/", movieController.getAllMovies);

/**
 * @openapi
 * /api/v1/movies/{id}:
 *   get:
 *     summary: Retrieve a single movie by its ID
 *     tags: [Movies]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Unique ID of the movie
 *     responses:
 *       200:
 *         description: Movie retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   $ref: '#/components/schemas/Movie'
 *                 message:
 *                   type: string
 *                   example: "Movie retrieved successfully"
 *       400:
 *         description: Missing movie ID
 *       404:
 *         description: Movie not found
 */
router.get(
    "/:id",
    validateRequest(movieSchema.getMovieById),
    movieController.getMovieById
);


/**
 * @openapi
 * /api/v1/movies:
 *   post:
 *     summary: Create a new movie
 *     tags: [Movies]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Movie'
 *           example:
 *             title: "Inception"
 *             description: "A mind-bending thriller about dreams."
 *             genre: "Sci-Fi"
 *     responses:
 *       201:
 *         description: Movie created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   $ref: '#/components/schemas/Movie'
 *                 message:
 *                   type: string
 *                   example: "Movie created successfully"
 *       400:
 *         description: Missing or invalid movie fields
 *       401:
 *         description: Unauthorized – missing or invalid token
 *       403:
 *         description: Forbidden – insufficient role
 */
router.post(
    "/",
    authenticate,
    isAuthorized({hasRole: ["admin"] } as AuthorizationOptions),
    validateRequest(movieSchema.create),
    movieController.createMovie
);

/**
 * @openapi
 * /api/v1/movies/{id}:
 *   put:
 *     summary: Update a movie by ID
 *     tags: [Movies]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Movie ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               genre:
 *                 type: string
 *             example:
 *               title: "Updated Title"
 *               description: "Updated Description"
 *               genre: "Action"
 *     responses:
 *       200:
 *         description: Movie updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   $ref: '#/components/schemas/Movie'
 *                 message:
 *                   type: string
 *                   example: "Movie updated successfully"
 *       400:
 *         description: Missing required fields or invalid movie ID
 *       401:
 *         description: Unauthorized – missing or invalid token
 *       403:
 *         description: Forbidden – insufficient role
 *       404:
 *         description: Movie not found
 */
router.put(
    "/:id",
    authenticate,
    isAuthorized({ hasRole: ["admin"] } as AuthorizationOptions),
    validateRequest(movieSchema.update),
    movieController.updateMovie
);

/**
 * @openapi
 * /api/v1/movies/{id}:
 *   delete:
 *     summary: Delete a movie by ID
 *     tags: [Movies]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Movie ID
 *     responses:
 *       200:
 *         description: Movie deleted successfully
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
 *                   example: "Movie deleted successfully"
 *       400:
 *         description: Missing or invalid movie ID
 *       401:
 *         description: Unauthorized – missing or invalid token
 *       403:
 *         description: Forbidden – insufficient role
 *       404:
 *         description: Movie not found
 */
router.delete(
    "/:id",
    authenticate,
    isAuthorized({ hasRole: ["admin"] } as AuthorizationOptions),
    validateRequest(movieSchema.delete),
    movieController.deleteMovie
);

export default router;