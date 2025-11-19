import { Request, Response, NextFunction } from "express";
import { HTTP_STATUS } from "../../../constants/httpConstants";
import * as ratingsService from "../services/ratingsService";
import { Rating } from "../models/ratingsModel";
import { errorResponse, successResponse } from "../models/responseModel";


/**
 * Manages requests and responses to retrieve all Ratings
 * @param req - The express Request
 * @param res  - The express Response
 * @param next - The express middleware chaining function
 */
export const getAllRatings = async (
    _req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const ratings: Rating[] = await ratingsService.getAllRatings();
        res.status(HTTP_STATUS.OK).json(
            successResponse(ratings, "Ratings successfully retrieved")
        );
    } catch (error: unknown) {
        next(error);
    }
};

/**
 * Manages requests and responses to retrieve Rating data based on ID.
 * @param req -The express request
 * @param res -The express response
 * @param next -The express middleware chaining function.
 */
export const getRatingById = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const { id } = req.params;
        if (!id) {
            res.status(HTTP_STATUS.BAD_REQUEST).json(
                errorResponse("Missing rating ID")
            );
        } else {
            const rating: Rating = await ratingsService.getRatingById(id);
            res.status(HTTP_STATUS.OK).json(
                successResponse(rating, "Rating successfully retrieved")
            );
        }

    } catch (error: unknown) {
        next(error);
    }
};

/**
 * Manages requests and responses to retrieve ratings by username
 * @param req -The express request
 * @param res - The express response
 * @param next - The express middleware chaining function
 */
export const getAllRatingsByUsername = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const { username } = req.params;

        if(!username) {
            res.status(HTTP_STATUS.BAD_REQUEST).json(
                errorResponse("Missing username")
            );

        } else {
            const ratings: Rating[] = await ratingsService
                .getAllRatingsByUsername(username);

            res.status(HTTP_STATUS.OK).json(
                successResponse(
                    ratings, 
                    "Ratings were successfully retrieved"
                )
            );
        }
    } catch (error: unknown) {
        next(error);
    }
};


/**
 * Manages requests, responses and validation to create a Rating.
 * @param req -The express request
 * @param res -The express response
 * @param next -The express middleware chaining function.
 */

export const createRating = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const { movieId, username, rating, comment } = req.body;
        if(!movieId || !username || ! rating || !comment) {
            res.status(HTTP_STATUS.BAD_REQUEST).json(
                errorResponse("Missing fields (movieId, username, rating and or comment")
            );
        } else {
            const newRating: Rating = await ratingsService.createRating({
                movieId,
                username,
                rating,
                comment,
            });
            res.status(HTTP_STATUS.CREATED).json(
                successResponse(newRating, "Rating created successfully")
            );
        }
    } catch (error: unknown) {
        next(error);
    }
};


/**
 * Manages requests and responses to update a rating.
 * @param req -The express request
 * @param res -The express response
 * @param next -The express middleware chaining function.
 */
export const updateRating = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const { id } = req.params;
        const { rating, comment } = req.body;

        if(!id) {
            res.status(HTTP_STATUS.BAD_REQUEST).json(
                errorResponse("Rating ID is required")
            );
        } else if (!rating || ! comment) {
            res.status(HTTP_STATUS.BAD_REQUEST).json(
                errorResponse("Fields required rating an or comment")
            );
        } else {
            const updatedRating: Rating = await ratingsService.updateRating(id, {
                rating,
                comment,
            });
            res.status(HTTP_STATUS.OK).json(
                successResponse(updatedRating, "Rating updated successfully")
            );
        }
    } catch (error: unknown) {
        next(error);
    }
};


/**
 * Manages requests and responses to delete a rating.
 * @param req -The express request
 * @param res -The express response
 * @param next -The express middleware chaining function
 */
export const deleteRating = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const { id } = req.params;
        if(!id) {
            res.status(HTTP_STATUS.BAD_REQUEST).json(
                errorResponse("Missing rating ID")
            );
        } else {
            await ratingsService.deleteRating(id);
            res.status(HTTP_STATUS.OK).json(
                successResponse(null, "Rating successfully deleted")
            );
        }

    } catch (error: unknown) {
        next(error);
    }
};