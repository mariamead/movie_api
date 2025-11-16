import { Request, Response, NextFunction } from "express";
import { HTTP_STATUS } from "../../src/constants/httpConstants";
import * as ratingsController from "../../src/api/v1/controllers/ratingsController";
import * as ratingsService from "../../src/api/v1/services/ratingsService";
import { Rating } from "../../src/api/v1/models/ratingsModel";

jest.mock("../../config/firebaseConfig", () => ({
  serviceAccount: {},
}));

jest.mock("../../src/api/v1/services/ratingsService");


describe("Ratings Controller", () => {
    let mockReq: Partial<Request>;
    let mockRes: Partial<Response>;
    let mockNext: NextFunction;

    // reusable mocks for any controller tests
    beforeEach(() => {
        jest.clearAllMocks();
        mockReq = { params: {}, body: {} };
        mockRes = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn(),
        };
        mockNext = jest.fn();
    });

    describe("getAllRatings", () => {
        it("should handle successful operation", async () => {
            const mockRating: Rating[] = [
                {
                    id: "Test id",
                    movieId: "Test id",
                    username: "Test username",
                    rating: 3,
                    comment: "Test comment",
                    createdAt: new Date(),
                },
            ];
            (ratingsService.getAllRatings as jest.Mock).mockReturnValue(mockRating);

            await ratingsController.getAllRatings(
                mockReq as Request,
                mockRes as Response,
                mockNext
            );

            expect(mockRes.status).toHaveBeenCalledWith(HTTP_STATUS.OK);
            expect(mockRes.json).toHaveBeenCalledWith({
                message: "Ratings successfully retrieved",
                status: "success",
                data: mockRating,
            });
        });
    });

    describe("getRatingById", () => {
        it("should handle successful operation", async () => {
            const mockRating: Rating = { 
                    id: "Test Id",
                    movieId: "Test id",
                    username: "Test username",
                    rating: 3,
                    comment: "Test comment",
                    createdAt: new Date(),
                };

                mockReq.params = { id: "Test id"};
            
            (ratingsService.getRatingById as jest.Mock).mockReturnValue(mockRating);

            await ratingsController.getRatingById(
                mockReq as Request,
                mockRes as Response,
                mockNext
            );

            expect(mockRes.status).toHaveBeenCalledWith(HTTP_STATUS.OK);
            expect(mockRes.json).toHaveBeenCalledWith(expect.objectContaining({
                status: "success",
                message: "Rating successfully retrieved",
                data: mockRating,
            }));
        });

        it("should return 400 when ID is missing", async () => {
            mockReq.params = {};

            await ratingsController.getRatingById(
                mockReq as Request,
                mockRes as Response,
                mockNext
            );

            expect(mockRes.status).toHaveBeenCalledWith(HTTP_STATUS.BAD_REQUEST);
            expect(mockRes.json).toHaveBeenCalledWith(expect.objectContaining({
                status: "error",
                error: expect.objectContaining({
                    message: "Missing rating ID",
                    code: undefined
                }),
                timestamp: expect.any(String),
            }));
        });

    });

    describe("createRating", () => {
        it("should handle successful creation", async () => {
            const mockBody = {
                movieId: "Test movie",
                username: "Test username",
                rating: 3,
                comment: "Test comment",
            };

            const mockRating: Rating = {
                id: "test_id",
                createdAt: new Date(),
                ...mockBody,
            };

            mockReq.body = mockBody;
            (ratingsService.createRating as jest.Mock).mockReturnValue(mockRating);

            await ratingsController.createRating(
                mockReq as Request,
                mockRes as Response,
                mockNext
            );

            expect(mockRes.status).toHaveBeenCalledWith(HTTP_STATUS.CREATED);
            expect(mockRes.json).toHaveBeenCalledWith({
                message: "Rating created successfully",
                data: mockRating,
                status: "success",
            });
        });
    });

    describe("update Rating", () => {
        it("should handle successful operation", async () => {
            mockReq.params = { id: "Test id"};
            const mockBody = { 
                    rating: 4,
                    comment: "Test comment",
            };

            const mockRating: Rating = {
                    id: "Test Id",
                    movieId: "Test id",
                    username: "Test username",
                    rating: 3,
                    comment: "Test comment",
                    createdAt: new Date(),
            };

            mockReq.body = mockBody;
            (ratingsService.updateRating as jest.Mock).mockReturnValue(mockRating);

            await ratingsController.updateRating(
                mockReq as Request,
                mockRes as Response,
                mockNext
            );

            expect(mockRes.status).toHaveBeenCalledWith(HTTP_STATUS.OK);
            expect(mockRes.json).toHaveBeenCalledWith(expect.objectContaining({
                status: "success",
                message: "Rating updated successfully",
                data: mockRating,
            }));
        });

        it("should return 400 when body is missing status and or rating", async () => {
            mockReq.params = { id: "Test id"};
            mockReq.body = {
                comment: "Test comment",
             };

            await ratingsController.updateRating(
                mockReq as Request,
                mockRes as Response,
                mockNext
            );

            expect(mockRes.status).toHaveBeenCalledWith(HTTP_STATUS.BAD_REQUEST);
            expect(mockRes.json).toHaveBeenCalledWith(expect.objectContaining({
                status: "error",
                error: expect.objectContaining({
                    message: "Fields required rating an or comment",
                code: undefined,
                }),
                timestamp: expect.any(String),
            }));
        });

    });



});