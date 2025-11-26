import express, { Router } from "express";
import { getUserDetails } from "../controllers/userController";
import authenticate from "../middleware/authenticate";
import isAuthorized from "../middleware/authorize";

const router: Router = express.Router();

/**
 * @openapi
 * /api/v1/users/{id}:
 *   get:
 *     summary: Get user details
 *     description: Retrieve details of a specific user. Accessible to admins, moderators, or themselves.
 *     tags:
 *       - Users
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         description: The unique ID of the user
 *         required: true
 *         schema:
 *           type: string
 *           example: "abc123"
 *     responses:
 *       200:
 *         description: User details retrieved successfully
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
 *                       example: "abc123"
 *                     username:
 *                       type: string
 *                       example: "johndoe"
 *                     name:
 *                       type: string
 *                       example: "John Doe"
 *                     email:
 *                       type: string
 *                       example: "john@example.com"
 *                     createdAt:
 *                       type: string
 *                       format: date-time
 *                       example: "2025-11-17T15:00:00.000Z"
 *                 message:
 *                   type: string
 *                   example: "User details retrieved successfully"
 *       401:
 *         description: Unauthorized – user is not authenticated
 *         content:
 *           application/json:
 *             example:
 *               message: "Unauthorized: No token provided"
 *       403:
 *         description: Forbidden – user does not have permission
 *         content:
 *           application/json:
 *             example:
 *               message: "Forbidden: Insufficient role"
 *       404:
 *         description: User not found
 *         content:
 *           application/json:
 *             example:
 *               message: "User not found"
 */
router.get(
    "/:id",
    authenticate,
    isAuthorized({ hasRole: ["admin", "moderator"], allowSameUser: true }),
    getUserDetails
);

export default router;