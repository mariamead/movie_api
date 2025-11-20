import express, { Router } from "express";
import { validateRequest } from "../middleware/validate";
import { userProfileSchemas } from "../validations/userProfileValidation";
import * as userProfileController from "../controllers/userProfileController";
import authenticate from "../middleware/authenticate";
import isAuthorized from "../middleware/authorize";
import { AuthorizationOptions } from "../models/authorizationOptions";

const router: Router = express.Router();

/**
 * @openapi
 * /api/v1/userProfile:
 *   get:
 *     summary: Get all user profiles
 *     tags: [UserProfile]
 *     responses:
 *       200:
 *         description: List of user profiles retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: string
 *                       username:
 *                         type: string
 *                       name:
 *                         type: string
 *                       email:
 *                         type: string
 *                 message:
 *                   type: string
 *                   example: User profile successfully retrieved
 */

router.get(
    "/",
    authenticate,
    isAuthorized({ hasRole: ["admin"] } as AuthorizationOptions),
    userProfileController.getAllUserProfiles
);

/**
 * @openapi
 * /api/v1/userProfile/{id}:
 *   get:
 *     summary: Get a single user profile by ID
 *     tags: [UserProfile]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *         description: User profile ID
 *     responses:
 *       200:
 *         description: User profile retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                     username:
 *                       type: string
 *                     name:
 *                       type: string
 *                     email:
 *                       type: string
 *                 message:
 *                   type: string
 *                   example: User profile successfully retrieved
 *       400:
 *         description: Missing user profile ID
 *        
 *       404:
 *         description: User profile not found
 *         
 */
router.get(
    "/:id",
    authenticate,
    isAuthorized({
        hasRole: ["admin", "moderator"],
        allowSameUser: true,
    } as AuthorizationOptions),
    validateRequest(userProfileSchemas.getUserProfileById),
    userProfileController.getUserProfileById
);

/**
 * @openapi
 * /api/v1/userProfile/{username}:
 *   get:
 *     summary: Get a single user profile by username
 *     tags: [UserProfile]
 *     parameters:
 *       - name: username
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *         description: User profile username
 *     responses:
 *       200:
 *         description: User profile retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                     username:
 *                       type: string
 *                     name:
 *                       type: string
 *                     email:
 *                       type: string
 *                 message:
 *                   type: string
 *                   example: User profile successfully retrieved
 *       400:
 *         description: Missing user profile username
 *        
 *       404:
 *         description: User profile not found
 *         
 */
router.get(
    "/:username",
    authenticate,
    isAuthorized({
        hasRole: ["user", "admin", "moderator"],
        allowSameUser: true,
    } as AuthorizationOptions),
    validateRequest(userProfileSchemas.getUserProfileByUsername),
    userProfileController.getUserProfileByUsername
);

/**
 * @openapi
 * /api/v1/userProfile:
 *   post:
 *     summary: Create a new user profile
 *     tags: [UserProfile]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - username
 *               - name
 *               - email
 *             properties:
 *               username:
 *                 type: string
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *             example:
 *               username: johndoe
 *               name: John Doe
 *               email: john@example.com
 *     responses:
 *       201:
 *         description: User profile created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                     username:
 *                       type: string
 *                     name:
 *                       type: string
 *                     email:
 *                       type: string
 *                 message:
 *                   type: string
 *                   example: User profile created successfully
 *       400:
 *         description: Missing required fields
 *       
 */
router.post(
    "/",
    authenticate,
    isAuthorized({
        hasRole: ["users", "admin", "moderator"],
    } as AuthorizationOptions),
    validateRequest(userProfileSchemas.create),
    userProfileController.createUserProfile
);

/**
 * @openapi
 * /api/v1/userProfile/{id}:
 *   put:
 *     summary: Update a user profile by ID
 *     tags: [UserProfile]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: User profile ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *             example:
 *               name: John Smith
 *               email: johnsmith@example.com
 *     responses:
 *       200:
 *         description: User profile updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                     username:
 *                       type: string
 *                     name:
 *                       type: string
 *                     email:
 *                       type: string
 *                 message:
 *                   type: string
 *                   example: User profile updated successfully
 *       400:
 *         description: Missing required fields or ID
 *   
 *       404:
 *         description: User profile not found
 */
router.put(
    "/:id",
    authenticate,
    isAuthorized({
        hasRole: ["users", "admin"],
        allowSameUser: true,
    } as AuthorizationOptions),
    validateRequest(userProfileSchemas.update),
    userProfileController.updateUserProfile
);

/**
 * @openapi
 * /api/v1/userProfile/{id}:
 *   delete:
 *     summary: Delete a user profile by ID
 *     tags: [UserProfile]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: User profile ID
 *     responses:
 *       200:
 *         description: User profile deleted successfully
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
 *                   example: User profile deleted successfully
 *       400:
 *         description: Missing user profile ID
 * 
 *       404:
 *         description: User profile not found
 *         
 */
router.delete(
    "/:id",
    authenticate,
    isAuthorized({ hasRole: ["admin"] } as AuthorizationOptions),
    validateRequest(userProfileSchemas.delete),
    userProfileController.deleteUserProfile
);

export default router;