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
 * /api/v1/userProfiles:
 *   get:
 *     summary: Retrieve all user profiles (Admin only)
 *     description: Returns a list of all user profiles in the system. Accessible only by users with the "admin" role.
 *     tags: [UserProfile]
 *     security:
 *       - bearerAuth: []   # Requires a valid Bearer token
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
 *                     $ref: '#/components/schemas/UserProfile'
 *                 message:
 *                   type: string
 *                   example: "User profile successfully retrieved"
 *       401:
 *         description: Unauthorized. Missing or invalid token
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Unauthorized: No token provided"
 *                 code:
 *                   type: string
 *                   example: "TOKEN_NOT_FOUND"
 *       403:
 *         description: Forbidden. User does not have the required role
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Forbidden: Insufficient role"
 *                 code:
 *                   type: string
 *                   example: "INSUFFICIENT_ROLE"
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
 *                       description: Auto-generated ID for the user profile
 *                     uid:
 *                       type: string
 *                       description: Firebase UID of the user
 *                     username:
 *                       type: string
 *                       description: Username of the user
 *                     name:
 *                       type: string
 *                       description: Full name of the user
 *                     email:
 *                       type: string
 *                       description: Email address of the user
 *                     createdAt:
 *                       type: string
 *                       format: date-time
 *                       nullable: true
 *                       description: Timestamp when the user profile was created
 *                     updatedAt:
 *                       type: string
 *                       format: date-time
 *                       nullable: true
 *                       description: Timestamp when the user profile was last updated
 *                 message:
 *                   type: string
 *                   example: User profile successfully retrieved
 *       400:
 *         description: Missing or invalid user profile ID
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "User profile ID is required"
 *       404:
 *         description: User profile not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "User profile not found"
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
 * /api/v1/userProfiles/username/{username}:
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
 *                       description: Auto-generated ID for the user profile
 *                     uid:
 *                       type: string
 *                       description: Firebase UID of the user
 *                     username:
 *                       type: string
 *                       description: Username of the user
 *                     name:
 *                       type: string
 *                       description: Full name of the user
 *                     email:
 *                       type: string
 *                       description: Email address of the user
 *                     createdAt:
 *                       type: string
 *                       format: date-time
 *                       nullable: true
 *                       description: Timestamp when the user profile was created
 *                     updatedAt:
 *                       type: string
 *                       format: date-time
 *                       nullable: true
 *                       description: Timestamp when the user profile was last updated
 *                 message:
 *                   type: string
 *                   example: User profile successfully retrieved
 *       400:
 *         description: Missing or invalid username
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Username is required"
 *       404:
 *         description: User profile not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "User profile not found"
 */
router.get(
    "/username/:username",
    authenticate,
    isAuthorized({
        hasRole: ["users", "admin", "moderator"],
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
 *                 description: Username of the user
 *               name:
 *                 type: string
 *                 description: Full name of the user
 *               email:
 *                 type: string
 *                 description: Email address of the user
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
 *                   $ref: '#/components/schemas/UserProfile'
 *                 message:
 *                   type: string
 *                   example: "User profile created successfully"
 *       400:
 *         description: Missing or invalid fields
 */
router.post(
    "/",
    authenticate,
    isAuthorized({
        hasRole: [ "users", "admin"],
        allowSameUser: true,
    }as AuthorizationOptions),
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
 *       - name: id
 *         in: path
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
 *                 description: Full name of the user
 *                 example: John Smith
 *               email:
 *                 type: string
 *                 format: email
 *                 description: User's email address
 *                 example: johnsmith@example.com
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
 *                     uid:
 *                       type: string
 *                     username:
 *                       type: string
 *                     name:
 *                       type: string
 *                     email:
 *                       type: string
 *                     createdAt:
 *                       type: string
 *                       format: date-time
 *                       nullable: true
 *                     updatedAt:
 *                       type: string
 *                       format: date-time
 *                       nullable: true
 *                 message:
 *                   type: string
 *                   example: "User profile updated successfully"
 *       400:
 *         description: Missing required fields or invalid ID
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
 * /api/v1/userProfiles/{id}:
 *   delete:
 *     summary: Delete a user profile by ID
 *     tags: [UserProfile]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: User profile ID to delete
 *     responses:
 *       200:
 *         description: User profile deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: null
 *                   nullable: true
 *                   example: null
 *                 message:
 *                   type: string
 *                   example: "User profile deleted successfully"
 *                 status:
 *                   type: string
 *                   example: "success"
 *       400:
 *         description: Missing or invalid user profile ID
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: "Validation error: ID is required"
 *                 status:
 *                   type: string
 *                   example: "error"
 *       404:
 *         description: User profile not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: "User profile not found"
 *                 status:
 *                   type: string
 *                   example: "error"
 */
router.delete(
    "/:id",
    authenticate,
    isAuthorized({ hasRole: ["admin"] } as AuthorizationOptions),
    validateRequest(userProfileSchemas.delete),
    userProfileController.deleteUserProfile
);

export default router;