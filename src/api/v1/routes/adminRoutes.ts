import express, { Router } from "express";
import { setCustomClaims } from "../controllers/adminController";
import authenticate from "../middleware/authenticate";
import isAuthorized from "../middleware/authorize";

const router: Router = express.Router();

/**
 * @openapi
 * /api/v1/admin/setCustomClaims:
 *   post:
 *     summary: Set custom claims for a user (Admin only)
 *     description: Allows an admin to set custom claims for a specific user. This endpoint is protected and requires admin privileges.
 *     tags:
 *       - Admin
 *     security:
 *       - bearerAuth: [] 
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - uid
 *               - claims
 *             properties:
 *               uid:
 *                 type: string
 *                 description: Firebase UID of the user to set custom claims for
 *                 example: "abc123"
 *               claims:
 *                 type: object
 *                 description: Key-value pairs representing the custom claims to set
 *                 example: { "role": "moderator" }
 *     responses:
 *       200:
 *         description: Custom claims successfully set
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Custom claims set successfully"
 *       401:
 *         description: Unauthorized – user is not authenticated
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Unauthorized: No token provided"
 *       403:
 *         description: Forbidden – user does not have admin privileges
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Forbidden: Insufficient role"
 *       400:
 *         description: Bad request – invalid UID or claims
 */

router.post(
    "/setCustomClaims",
    authenticate,
    isAuthorized({ hasRole: ["admin"] }),
    setCustomClaims
);

export default router;