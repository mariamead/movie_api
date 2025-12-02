import Joi from "joi";
import { RequestSchema } from "../middleware/validate";



/**
 * @openapi
 * components:
 *   schemas:
 *     UserProfile:
 *       type: object
 *       required:
 *         - id
 *         - username
 *         - name
 *         - email
 *       properties:
 *         id:
 *           type: string
 *           description: Unique ID of the user profile
 *           example: abc123
 *         username:
 *           type: string
 *           description: Username of the user (5-26 alphanumeric characters)
 *           example: johndoe
 *         name:
 *           type: string
 *           description: Full name of the user
 *           example: John Doe
 *         email:
 *           type: string
 *           format: email
 *           description: User's email address (only .com and .ca allowed)
 *           example: john@example.com
 *         createdAt:
 *           type: string
 *           format: date-time
 *           description: Profile creation timestamp
 *           example: 2025-11-17T15:00:00.000Z
 */

export const userProfileSchemas: Record<string, RequestSchema> = {
    //POST create user profile
    create: {
        body: Joi.object({
            // can only be letter and number with min 5 and max 25 in length
            username: Joi.string()
                .alphanum()
                .min(5)
                .max(26)
                .required()
                .messages({
                    "any.required": "Username is required",
                    "string.empty": "Username cannot be empty",
                    "string.min": "Username should have a minimum length of 5",
                    "string.max": "Username should have a max length of 26",
            }),
            name: Joi.string().required().messages({
                "any.required": "Name is required",
                "string.empty": "Name cannot be empty",
            }),
            email: Joi.string()
                .email({minDomainSegments: 2, tlds: { allow: ['com',"ca"]}})
                .required()
                .messages({
                    "any.required": "email is required",
                    "string.empty": "email cannot be empty",
            }),
            
        }),
    },

    // GET get user profile by ID
    getUserProfileById: {
        params: Joi.object({
            id: Joi.string().required().messages({
                "any.required": "ID is required",
                "string.empty": "ID cannot be empty",
            }),
        }),
    },


      // GET get user profile by username
    getUserProfileByUsername: {
        params: Joi.object({
            username: Joi.string()
                .alphanum()
                .min(5)
                .max(26)
                .required()
                .messages({
                    "any.required": "Username is required",
                    "string.empty": "Username cannot be empty",
                    "string.min": "Username should have a minimum length of 5",
                    "string.max": "Username should have a max length of 26",
            }),
        }),
    },

    // PUT update user profile
    update: {
        params: Joi.object({
            id: Joi.string().required().messages({
                "any.required": "ID is required",
                "string.empty": "ID cannot be empty",
            }),
        }),
        body: Joi.object({
            name: Joi.string().optional().messages({
                "string.empty": "Name cannot be empty",
            }),
            email: Joi.string().email({minDomainSegments: 2, tlds: { allow: ['com',"ca"]}}).optional().messages({
                "string.email": "Email must be a valid .com or .ca address",
                "string.empty": "Email cannot be empty",
            }),

        }),
    },
    // DELETE - delete user profile
    delete: {
        params: Joi.object({
            id: Joi.string().required().messages({
                "any.required": "ID is required",
                "string.empty": "ID cannot be empty",
            }),
        }),
    },
};