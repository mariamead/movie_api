import request, { Response } from "supertest";
import app from "../../src/app";
import { auth } from "../../config/firebaseConfig";
import * as ratingsService from "../../src/api/v1/services/ratingsService";

jest.mock("../../config/firebaseConfig", () => ({
    auth: {
    verifyIdToken: jest.fn(),
  },
  serviceAccount: {},
}));
jest.mock("../../src/api/v1/services/ratingsService", () => ({
    __esModule: true,
    createRating: jest.fn(),
}));

beforeAll(() => {
    jest.spyOn(console, "error").mockImplementation(() => {});
});

afterAll(() => {
    (console.error as jest.Mock).mockRestore();
});

describe("POST /api/v1/rating - Authentication and Authorization Integration", () => {
    it("should return 401 with proper error format when no token provided", async () => {
        // Act
        const response = await request(app)
            .post("/api/v1/ratings")
            .send({
                id: "Test Id",
                movieId: "Test Movie ID",
                username: "testUsername",
                rating: 3,
            });

        // Assert
        expect(response.status).toBe(401);
        expect(response.body).toMatchObject({
            error: {
                code: "TOKEN_NOT_FOUND",
                message: "Unauthorized: No token provided",
            },
            timestamp: expect.any(String),
        });
    });

    it("should return 403 with proper error format when user lacks role", async () => {
        // Arrange
        // User role, but route requires admin/manager
        (auth.verifyIdToken as jest.Mock).mockResolvedValueOnce({
            uid: "user123",
            role: "",
        });

        // Act
        const response: Response = await request(app)
            .post("/api/v1/ratings")
            .set("Authorization", "Bearer valid-token")
            .send({ 
                data: {
                    id: "Test Id",
                    movieId: "Test Movie ID",
                    username: "testUsername",
                    rating: 3,
                },
                message: "Watchlist created successfully",
                timestamp: expect.any(String),
            });
       
        // Assert
        expect(response.status).toBe(403);
        expect(response.body).toMatchObject({
            error: {
                code: "ROLE_NOT_FOUND",
                message: "Forbidden: No role found",
            },
            timestamp: expect.any(String),
        });
    });

    it("should succeed when user has proper role and token", async () => {
        // Arrange
        (auth.verifyIdToken as jest.Mock).mockResolvedValueOnce({
            uid: "admin123",
            role: "admin",
        });

        (ratingsService.createRating as jest.Mock).mockResolvedValueOnce({
            id: "Test Id",
            movieId: "Test Movie ID",
            username: "testUsername",
            rating: 3,
            comment: "Test comment",
        });
        // Act
        const response: Response = await request(app)
            .post("/api/v1/ratings")
            .set("Authorization", "Bearer valid-admin-token")
            .send({
                movieId: "movie123",    
                username: "testUser",   
                rating: 5,              
                comment: "Test comment",
            });

        // Assert
        // Or whatever success status you use
        expect(response.status).toBe(201);
    });
});