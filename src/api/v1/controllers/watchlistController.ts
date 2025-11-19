import { Request, Response, NextFunction } from "express";
import { HTTP_STATUS } from "../../../constants/httpConstants";
import * as watchlistService from "../services/watchlistService";
import { Watchlist } from "../models/watchlistModel";
import { successResponse, errorResponse } from "../models/responseModel";



/**
 * Manages requests and responses to retrieve all watchlists
 * @param req -The express Request
 * @param res -The express Response
 * @param next - The express middleware chaining function
 */
export const getAllWatchlistItems = async (
    _req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const watchlists : Watchlist[] = await watchlistService
            .getAllWatchlistItems();

        res.status(HTTP_STATUS.OK).json(
            successResponse(watchlists, "Watchlists successfully retrieved")
        );
    } catch (error: unknown) {
        next(error);
    }
};

/**
 * Manages requests and responses to retrieve watchlists by username
 * @param req -The express request
 * @param res - The express response
 * @param next - The express middleware chaining function
 */
export const getAllWatchlistByUsername = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const { username } = req.params;

        if(!username) {
            res.status(HTTP_STATUS.BAD_REQUEST).json(
                errorResponse("Missing user ID")
            );

        } else {
            const watchlists: Watchlist[] = await watchlistService
                .getAllWatchlistByUsername(username);

            res.status(HTTP_STATUS.OK).json(
                successResponse(
                    watchlists, 
                    "Watchlists were successfully retrieved"
                )
            );
        }
    } catch (error: unknown) {
        next(error);
    }
};


/**
 * Manages requests and responses to retrieve a watchlist by ID
 * @param req - The express request
 * @param res - The express response
 * @param next - The express middleware chaining function
 */
export const getWatchlistById = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const { id } = req.params;

        if (!id) {
            res.status(HTTP_STATUS.BAD_REQUEST).json(
                errorResponse("Missing watchlist ID")
            );

        } else {
            const watchlist: Watchlist = await watchlistService
                .getWatchlistById(id);

            res.status(HTTP_STATUS.OK).json(
                successResponse(watchlist, "Watchlist successfully retrieved")
            );
        }
    } catch (error: unknown){
        next(error);
    }
};


/**
 * Manages requests and responses to create a Watchlist
 * @param req - The express request
 * @param res -The express response
 * @param next - The express middleware chaining function
 */
export const createWatchlist = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        //const userId: string = req.user.uid; to connect it to uid of firebase?(this would connect uid==userId of firebase check which one)
        const { username, title, status, rating } = req.body;

        if(!username || !title || !status) {
            res.status(HTTP_STATUS.BAD_REQUEST).json(
                errorResponse("Missing required Watchlist fields")
            );
        } else {
            // have userProfile connect with uid example const userProfile = await getUserProfileByUid(uid);?(decide which way to use)
            const newWatchlist: Watchlist = await watchlistService.createWatchlist({
                    username,
                    title,
                    status,
                    rating
            });
            res.status(HTTP_STATUS.CREATED).json(
                successResponse(newWatchlist, "Watchlist successfully created")
            );
        }
    } catch (error: unknown) {
        next(error);
    }
};


/**
 * Manages requests and responses to update a watchlist
 * @param req - The express request
 * @param res - The express response
 * @param next - The express middleware chaining function
 */
export const updateWatchlist = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const { id } = req.params;

        const { status, rating } = req.body;
        if(!req.body.status || !req.body.rating) {
            res.status(HTTP_STATUS.BAD_REQUEST).json(
                errorResponse("Missing field (status or rating) must be "
                    +"provided to update.")
            );
        } else {
            const updatedWatchlist : Watchlist = await watchlistService
            .updateWatchlist(id, {
                status,
                rating
            });

            res.status(HTTP_STATUS.OK).json(
                successResponse(updatedWatchlist, "Watchlist updated successfully")
            );
        }

    } catch (error: unknown) {
        next(error);
    }
};

/**
 * Manages requests and responses to delete a watchlist
 * @param req - The express response
 * @param res - The express request
 * @param next - the express chaining middleware function
 */
export const deleteWatchlist = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const { id } = req.params;
        if(!id) {
            res.status(HTTP_STATUS.BAD_REQUEST).json(
                errorResponse("Missing watchlist ID")
            );
        } else {
            await watchlistService.deleteWatchlist(id);
            res.status(HTTP_STATUS.OK).json(
                successResponse(null, "Watchlist deleted successfully")
            );
        }
    } catch (error: unknown) {
        next(error);
    }
};

