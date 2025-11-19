import request from "supertest";
import app from "../../src/app";
import * as ratingsController from "../../src/api/v1/controllers/ratingsController";
import { HTTP_STATUS } from "../../src/constants/httpConstants";



jest.mock("../../src/api/v1/controllers/ratingsController", () => ({
    getAllRatings: jest.fn((req, res) => res.status(HTTP_STATUS.OK).send()),
    getRatingById: jest.fn((req, res) => res.status(HTTP_STATUS.OK).send()),
    createRating: jest.fn((req, res) => res.status(HTTP_STATUS.CREATED).send()),
    updateRating: jest.fn((req, res) => res.status(HTTP_STATUS.OK).send()),
    deleteRating: jest.fn((req, res) => res.status(HTTP_STATUS.OK).send()),
}));


describe("Ratings Routes", () => {
    process.env.FIREBASE_PROJECT_ID = "test-project";
    process.env.NODE_ENV = "test";
    afterEach(() => {
        jest.clearAllMocks();
    });

    describe("GET /api/v1/ratings/", () => {
        it("should call getAllRatings controller", async () => {
            await request(app).get("/api/v1/ratings/");
            expect(ratingsController.getAllRatings).toHaveBeenCalled();
        });
    });

     //get movie by ID
    describe("GET /api/v1/ratings/:id", () => {
        it("should call getRatingById controller", async () => {
            await request(app).get("/api/v1/ratings/testId");

            expect(ratingsController.getRatingById).toHaveBeenCalled();
        });

    });

    describe("POST /api/v1/ratings/", () => {
        it("should call createRating controller with valid data", async () => {
            const mockRating = {
                movieId: "Test movie ID",
                username: "Test username",
                rating: 3,
                comment: "Test comment",
            }; 

            await request(app).post("/api/v1/ratings/").send(mockRating);
            expect(ratingsController.createRating).toHaveBeenCalled();
        });
    });

    describe("PUT /api/v1/ratings/:id", () => {
        it("should call updateRating controller with valid data", async () => {
            const mockRating = {
                rating: 1,
                comment: " New Test comment",
            }; 

            await request(app).put("/api/v1/ratings/testId").send(mockRating);
            expect(ratingsController.updateRating).toHaveBeenCalled();
        });
    });

    describe("DELETE /api/v1/ratings/:id", () => {
        it("should call deleteMovie controller with valid data", async () => {
            await request(app).delete("/api/v1/ratings/testId");
            expect(ratingsController.deleteRating).toHaveBeenCalled();
        });
    });
});