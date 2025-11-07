import Joi from "joi";
import { RequestSchema } from "../middleware/validate";



export const userProfileSchemas: Record<string, RequestSchema> = {
    //POST create user profile
    create: {
        body: Joi.object({
            username: Joi.string().required().messages({
                "any.required": "Username is required",
                "string.empty": "Username cannot be empty",
            }),
            name: Joi.string().required().messages({
                "any.required": "Name is required",
                "string.empty": "Name cannot be empty",
            }),
            email: Joi.string().required().messages({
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
            email: Joi.string().optional().messages({
                "string.empty": "Name cannot be empty",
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