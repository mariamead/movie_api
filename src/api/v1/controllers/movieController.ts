import { Request, Response, NextFunction } from "express";
import { HTTP_STATUS } from "../../../constants/httpConstants";
import * as movieService from "../services/moviesService";
import { Movie } from "../models/movieModel";
import { errorResponse, successResponse } from "../models/responseModel";


/**
 * Manages requests and responses to retrieve all movies.
 * @param req - The express request 
 * @param res - The express response
 * @param Next - The express middleware chaining function
 */
export const getAllMovies = async (
    _req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const movie: Movie[] = await movieService.getAllMovies();
        res.status(HTTP_STATUS.OK).json(
            successResponse(movie, "Movies successfully retrieved")
        );
    } catch (error: unknown) {
        next(error);
    }
};


/**
 * Manages requests and responses to retrieve movie by ID
 * @param req - The express request
 * @param res - The express response
 * @param Next - The express middleware chaining function
 */
export const getMovieById = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const { id } = req.params;

        if(!id) {
            res.status(HTTP_STATUS.BAD_REQUEST).json(
                errorResponse("Missing movie id")
            );
        
        } else {
            const movie: Movie = await movieService.getMovieById(id);
            res.status(HTTP_STATUS.OK).json(
                successResponse(movie, "Movie retrieved successfully")
            );
        }

    } catch (error: unknown) {
        next(error);
    }
};

/**
 * Manages requests and responses and validation to create a movie
 * @param req - The express request 
 * @param res - The express response
 * @param next - The express middleware chaining function
 */
export const createMovie = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const { title, description, genre }  = req.body; 
        if ( !title || !description || !genre ) {
            res.status(HTTP_STATUS.BAD_REQUEST).json(
                errorResponse("Missing required movie fields")
            );
        } else {
            const newMovie: Movie = await movieService.createMovie({
                title,
                description,
                genre
            });
            res.status(HTTP_STATUS.CREATED).json(
                successResponse(newMovie, "Movie created successfully")
            );
        }
    } catch (error: unknown) {
        next(error);
    }
};

/**
 * Manages requests and responses to update a movie
 * @param req -The express request
 * @param res - The express request
 * @param next - The express request
 */
export const updateMovie = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const { id } = req.params;
        const { title, description, genre } = req.body;
        if(!id) {
            res.status(HTTP_STATUS.BAD_REQUEST).json(
                errorResponse("Missing movie ID")
            );
        } else if( !title || ! description || !genre ) {
            res.status(HTTP_STATUS.BAD_REQUEST).json(
                errorResponse("Missing field (title, description, genre)"+
                    " must be provided to update movie")
            );
        } else {
            const updatedMovie: Movie = await movieService.updateMovie(id, {
                title,
                description,
                genre
            });
            res.status(HTTP_STATUS.OK).json(
                successResponse(updatedMovie, "Movie updated successfully")
            );
        }
    } catch (error: unknown) {
        next(error);
    }
}


/**
 * Manages requests and responses to delete a movie
 * @param req - The express request
 * @param res - The express response
 * @param next - The express middleware chaining function
 */
export const deleteMovie = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const { id } = req.params;
        if(!id) {
            res.status(HTTP_STATUS.BAD_REQUEST).json(
                errorResponse("Missing movie ID")
            );
        } else {
            await movieService.deleteMovie(id);
            res.status(HTTP_STATUS.OK).json(
                successResponse(null, "Movie deleted successfully")
            );
        }
    } catch (error: unknown) {
        next(error);
    }
}