import Joi from "joi";
import { RequestSchema } from "../middleware/validate";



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
            //password: Joi.string().patturn(new RegExp('^[a-zA-Z0-9]{3,30}$')),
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