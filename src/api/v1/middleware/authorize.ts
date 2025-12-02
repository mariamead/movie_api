import { Request, Response, NextFunction } from "express";
import { AuthorizationOptions } from "../models/authorizationOptions";
import { MiddlewareFunction } from "../types/express";
import { AuthorizationError } from "../errors/errors";
import { getUserProfileByUsername } from "../services/userProfileService";
import { UserProfile } from "../models/userProfileModel";

const isAuthorized = (
    authOptions: AuthorizationOptions
): MiddlewareFunction => {
    return async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { role, uid } = res.locals;
            const { id, username } = req.params;

            // Allow if the user is accessing their own data
            // allowSameUser is a flag to indicate whether users can access their own data
            if (authOptions.allowSameUser && id && uid === id) {
                return next();
            }

            if (authOptions.allowSameUser && username) {
                const userProfile: UserProfile = await getUserProfileByUsername(username);
                if (!userProfile) {
                    throw new AuthorizationError("User not found", "USER_NOT_FOUND");
                }

                if (userProfile.uid === uid) {
                    return next();
                }

            }

            // If no role exists for the user, throw an error
            if (!role) {
                throw new AuthorizationError(
                    "Forbidden: No role found",
                    "ROLE_NOT_FOUND"
                );
            }

            // Check if the user's role is one of the allowed roles
            if (authOptions.hasRole.includes(role)) {
                return next();
            }

            // If no role is found throw an error
            throw new AuthorizationError(
                "Forbidden: Insufficient role",
                "INSUFFICIENT_ROLE"
            );
        } catch (error: unknown) {
            next(error);
        }
    };
};

export default isAuthorized;