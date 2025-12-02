import { Request, Response, NextFunction } from "express";
import { validateRequest } from "../../src/api/v1/middleware/validate";
import { watchlistSchemas } from "../../src/api/v1/validations/watchlistValidation";
import { MiddlewareFunction } from "../../src/api/v1/types/express";
import { WatchStatus } from "../../src/api/v1/models/watchlistModel";
import { HTTP_STATUS } from "../../src/constants/httpConstants";

describe("Validation Middleware", () => {
    let mockReq: Partial<Request>;
    let mockRes: Partial<Response>;
    let mockNext: NextFunction;

    beforeEach(() => {
        mockReq = {
            body: {},
            params: {},
            query: {},
        };
        mockRes = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn(),
        };
        mockNext = jest.fn();
    });

    it("should pass validation for valid watchlist data", () => {
        // Arrange
        mockReq.body = {
            username: "validUsername",
            title: "Valid title",
            status: WatchStatus.Watching,
            rating: 3,
        };
        const middleware: MiddlewareFunction = validateRequest(
            watchlistSchemas.create
        );

        // Act
        middleware(mockReq as Request, mockRes as Response, mockNext);

        // Assert
        expect(mockNext).toHaveBeenCalled();
        expect(mockRes.status).not.toHaveBeenCalled();
    });

    it("should fail validation when username is empty string", () => {
        // Arrange
        mockReq.body = {
            username: "",
            title: "Test title",
            status: WatchStatus.Watching,
            rating: 3,
            
        };
        const middleware: MiddlewareFunction = validateRequest(
            watchlistSchemas.create
        );

        // Act
        middleware(mockReq as Request, mockRes as Response, mockNext);

        // Assert
        expect(mockNext).not.toHaveBeenCalled();
        expect(mockRes.status).toHaveBeenCalledWith(HTTP_STATUS.BAD_REQUEST);
        expect(mockRes.json).toHaveBeenCalledWith({
            error: "Validation error: Body: Username cannot be empty",
        });
    });

    it("should fail validation when username in params is invalid", () => {
        mockReq.params = { username: "abc" }; // too short
        const middleware: MiddlewareFunction = validateRequest(
            watchlistSchemas.getAllWatchlistByUsername
        );

        middleware(mockReq as Request, mockRes as Response, mockNext);

        expect(mockNext).not.toHaveBeenCalled();
        expect(mockRes.status).toHaveBeenCalledWith(HTTP_STATUS.BAD_REQUEST);
        expect(mockRes.json).toHaveBeenCalledWith({
            error: "Validation error: Params: Username should have a minimum length of 5",
        });
    });

    it("should fail validation when username is too short", () => {
        mockReq.body = {
            username: "abc",
            title: "Test title",
            status: WatchStatus.Watching,
            rating: 3,
        };
        const middleware: MiddlewareFunction = validateRequest(
            watchlistSchemas.create
        );

        middleware(mockReq as Request, mockRes as Response, mockNext);

        expect(mockNext).not.toHaveBeenCalled();
        expect(mockRes.status).toHaveBeenCalledWith(HTTP_STATUS.BAD_REQUEST);
        expect(mockRes.json).toHaveBeenCalledWith({
            error: "Validation error: Body: Username should have a minimum length of 5",
        });
    });

    it("should fail validation when rating is invalid (less than 0)", () => {
        mockReq.body = {
            username: "testUsername",
            title: "Test title",
            rating: -1,
        };
        const middleware: MiddlewareFunction = validateRequest(
            watchlistSchemas.create
        );

        middleware(mockReq as Request, mockRes as Response, mockNext);

        expect(mockNext).not.toHaveBeenCalled();
        expect(mockRes.status).toHaveBeenCalledWith(HTTP_STATUS.BAD_REQUEST);
        expect(mockRes.json).toHaveBeenCalledWith({
            error: "Validation error: Body: Rating must be one of the allowed values: 0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5, Body: Rating must be at least 0",
        });
    });
});