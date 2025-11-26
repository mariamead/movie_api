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
 *                   example: User profile successfully retrieved
 *       401:
 *         description: Unauthorized. Missing or invalid token
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Unauthorized: No token provided
 *                 code:
 *                   type: string
 *                   example: TOKEN_NOT_FOUND
 *       403:
 *         description: Forbidden. User does not have the required role
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Forbidden: Insufficient role
 *                 code:
 *                   type: string
 *                   example: INSUFFICIENT_ROLE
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
 *     description: Retrieve a user profile by its ID. Accessible by admin, moderator, or the user themselves.
 *     tags: [UserProfile]
 *     security:
 *       - bearerAuth: []   # Requires a valid Bearer token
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
 *                   $ref: '#/components/schemas/UserProfile'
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
 *                   example: ID is required
 *                 code:
 *                   type: string
 *                   example: ID_REQUIRED
 *       401:
 *         description: Unauthorized. Missing or invalid token
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Unauthorized: No token provided
 *                 code:
 *                   type: string
 *                   example: TOKEN_NOT_FOUND
 *       403:
 *         description: Forbidden. User does not have the required role
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Forbidden: Insufficient role
 *                 code:
 *                   type: string
 *                   example: INSUFFICIENT_ROLE
 *       404:
 *         description: User profile not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: User profile not found
 *                 code:
 *                   type: string
 *                   example: USER_PROFILE_NOT_FOUND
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
 *     description: Retrieve a user profile by its username. Accessible by admin, moderator, or the user themselves.
 *     tags: [UserProfile]
 *     security:
 *       - bearerAuth: []   # Requires a valid Bearer token
 *     parameters:
 *       - name: username
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *           minLength: 5
 *           maxLength: 26
 *         description: User profile username (5-26 alphanumeric characters)
 *     responses:
 *       200:
 *         description: User profile retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   $ref: '#/components/schemas/UserProfile'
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
 *                   example: Username is required
 *                 code:
 *                   type: string
 *                   example: USERNAME_REQUIRED
 *       401:
 *         description: Unauthorized. Missing or invalid token
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Unauthorized: No token provided
 *                 code:
 *                   type: string
 *                   example: TOKEN_NOT_FOUND
 *       403:
 *         description: Forbidden. User does not have the required role
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Forbidden: Insufficient role
 *                 code:
 *                   type: string
 *                   example: INSUFFICIENT_ROLE
 *       404:
 *         description: User profile not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: User profile not found
 *                 code:
 *                   type: string
 *                   example: USER_PROFILE_NOT_FOUND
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
 *     description: Create a new user profile. Accessible by users with role `user`, `admin`, or `moderator`.
 *     tags: [UserProfile]
 *     security:
 *       - bearerAuth: []  # Requires a valid Bearer token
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
 *                 description: Unique username (5-26 alphanumeric characters)
 *                 example: johndoe
 *               name:
 *                 type: string
 *                 description: Full name of the user
 *                 example: John Doe
 *               email:
 *                 type: string
 *                 format: email
 *                 description: User's email address (only `.com` and `.ca` allowed)
 *                 example: john@example.com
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
 *                   example: User profile created successfully
 *       400:
 *         description: Validation error or missing required fields
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Username is required
 *                 code:
 *                   type: string
 *                   example: USERNAME_REQUIRED
 *       401:
 *         description: Unauthorized. Missing or invalid token
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Unauthorized: No token provided
 *                 code:
 *                   type: string
 *                   example: TOKEN_NOT_FOUND
 *       403:
 *         description: Forbidden. User does not have the required role
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Forbidden: Insufficient role
 *                 code:
 *                   type: string
 *                   example: INSUFFICIENT_ROLE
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
 *     description: Update the name or email of a user profile. Accessible by the user themselves or by admins.
 *     tags: [UserProfile]
 *     security:
 *       - bearerAuth: []  # Requires a valid Bearer token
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
 *                   $ref: '#/components/schemas/UserProfile'
 *                 message:
 *                   type: string
 *                   example: User profile updated successfully
 *       400:
 *         description: Missing required fields or invalid ID
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: ID is required
 *                 code:
 *                   type: string
 *                   example: ID_REQUIRED
 *       401:
 *         description: Unauthorized. Missing or invalid token
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Unauthorized: No token provided
 *                 code:
 *                   type: string
 *                   example: TOKEN_NOT_FOUND
 *       403:
 *         description: Forbidden. User does not have the required role or is not allowed to update this profile
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Forbidden: Insufficient role
 *                 code:
 *                   type: string
 *                   example: INSUFFICIENT_ROLE
 *       404:
 *         description: User profile not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: User profile not found
 *                 code:
 *                   type: string
 *                   example: USER_NOT_FOUND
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
 *     description: Delete a user profile. Only accessible by admins.
 *     tags: [UserProfile]
 *     security:
 *       - bearerAuth: []  # Requires a valid Bearer token
 *     parameters:
 *       - name: id
 *         in: path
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
 *                   type: string
 *                   nullable: true
 *                   example: null
 *                 message:
 *                   type: string
 *                   example: User profile deleted successfully
 *       400:
 *         description: Missing or invalid user profile ID
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: ID is required
 *                 code:
 *                   type: string
 *                   example: ID_REQUIRED
 *       401:
 *         description: Unauthorized. Missing or invalid token
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Unauthorized: No token provided
 *                 code:
 *                   type: string
 *                   example: TOKEN_NOT_FOUND
 *       403:
 *         description: Forbidden. Only admins can delete a user profile
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Forbidden: Insufficient role
 *                 code:
 *                   type: string
 *                   example: INSUFFICIENT_ROLE
 *       404:
 *         description: User profile not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: User profile not found
 *                 code:
 *                   type: string
 *                   example: USER_NOT_FOUND
 */
router.delete(
    "/:id",
    authenticate,
    isAuthorized({ hasRole: ["admin"] } as AuthorizationOptions),
    validateRequest(userProfileSchemas.delete),
    userProfileController.deleteUserProfile
);

export default router;