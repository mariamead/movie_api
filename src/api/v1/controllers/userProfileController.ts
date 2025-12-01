import { Request, Response, NextFunction } from "express";
import { HTTP_STATUS } from "../../../constants/httpConstants";
import * as userProfileService from "../services/userProfileService";
import { UserProfile } from "../models/userProfileModel";
import { successResponse, errorResponse } from "../models/responseModel";



/**
 *  Manages requests and responses to retrieve all user profiles
 * @param req - The express Request
 * @param res - The express Response
 * @param next - The express middleware chaining function
 */
export const getAllUserProfiles = async (
    _req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const userProfile: UserProfile[] = await userProfileService.getAllUserProfiles();
        res.status(HTTP_STATUS.OK).json(
            successResponse(userProfile, "User profile successfully retrieved")
        );
    } catch (error: unknown) {
        next(error);
    }
};

/**
 * Manages requests and responses to retrieve user profile by ID
 * @param req The express Request
 * @param res - The express Response
 * @param next - The express middleware chaining function
 */
export const getUserProfileById = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const { id } = req.params;
        if(!id) {
            res.status(HTTP_STATUS.BAD_REQUEST).json(
                errorResponse("Missing user profile ID")
            );
        } else {
            const userProfile: UserProfile = await userProfileService.getUserProfileById(id);
            res.status(HTTP_STATUS.OK).json(
                successResponse(userProfile, "User profile successfully retrieved")
            );
        }
    } catch (error: unknown) {
        next(error);
    }
};

/**
 * Manages requests and responses to retrieve user profile by username
 * @param req The express Request
 * @param res - The express Response
 * @param next - The express middleware chaining function
 */
export const getUserProfileByUsername = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const { username } = req.params;
        if(!username) {
            res.status(HTTP_STATUS.BAD_REQUEST).json(
                errorResponse("Missing user profile username")
            );
        } else {
            const userProfile: UserProfile = await userProfileService.getUserProfileByUsername(username);
            res.status(HTTP_STATUS.OK).json(
                successResponse(userProfile, "User profile successfully retrieved")
            );
        }
    } catch (error: unknown) {
        next(error);
    }
};


/**
 * Manages requests and responses to create a user profile
 * @param req -The express Request
 * @param res -The express Response
 * @param next -The express middleware chaining function
 */
export const createUserProfile = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const { username, name, email } = req.body;
        const uid: string | undefined = res.locals.uid;

        if(!uid) {
            res.status(HTTP_STATUS.BAD_REQUEST).json(
                errorResponse("uid missing from firebase")
            );
        }else if(!username || !name || !email) {
            res.status(HTTP_STATUS.BAD_REQUEST).json(
                errorResponse("Missing required fields")
            );
        } else {
            const newUserProfile: UserProfile = await userProfileService.createUserProfile({
                uid,
                username,
                name,
                email
            });
            res.status(HTTP_STATUS.CREATED).json(
                successResponse(newUserProfile, "User profile created successfully")
            );
        }
    } catch (error: unknown) {
        next(error);
    }
};


/**
 * Manages request and responses to update a user profile
 * @param req -The express request
 * @param res -The express response
 * @param next -The express middleware chaining function
 */
export const updateUserProfile = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const { id } = req.params;
        const { name, email } = req.body;
        if(!id) {
            res.status(HTTP_STATUS.BAD_REQUEST).json(
                errorResponse("User profile ID is required")
            );
        } else if (!req.body.name || !req.body.email) {
            res.status(HTTP_STATUS.BAD_REQUEST).json(
                errorResponse("Missing field (name or email) must be"+
                    " provided to update user profile"
                )
            );
        } else {
            const updatedUserProfile: UserProfile = await userProfileService.updateUserProfile(
                id,
                {
                    name,
                    email
                });
            res.status(HTTP_STATUS.OK).json(
                successResponse(updatedUserProfile, "User profile updated successfully")
            );
        }
    } catch (error: unknown) {
        next(error);
    }
};

/**
 * Manages request and responses to delete a user profile
 * @param req -The express request
 * @param res -The express response
 * @param next -The express middleware chaining function
 */
export const deleteUserProfile = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const { id } = req.params;
        if(!id) {
            res.status(HTTP_STATUS.BAD_REQUEST).json(
                errorResponse("User profile with ID is required")
            );
        } else {
            await userProfileService.deleteUserProfile(id);
            res.status(HTTP_STATUS.OK).json(
                successResponse(null, "User profile deleted successfully")
            );
        } 

    } catch (error: unknown) {
        next(error);
    }
};