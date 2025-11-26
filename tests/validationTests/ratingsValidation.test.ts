import { Request, Response, NextFunction } from "express";
import { validateRequest } from "../../src/api/v1/middleware/validate";
import { ratingSchemas } from "../../src/api/v1/validations/ratingValidation";
import { MiddlewareFunction } from "../../src/api/v1/types/express";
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

    it("should pass validation for valid rating data", () => {
        // Arrange
        mockReq.body = {
            movieId: "Test ID",
            username: "TestName",
            rating: 3,
            comment: "Test comment",
        };
        const middleware: MiddlewareFunction = validateRequest(
            ratingSchemas.create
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
            movieId: "Test ID",
            username: "",
            rating: 3,
            comment: "Test comment",
            
        };
        const middleware: MiddlewareFunction = validateRequest(
            ratingSchemas.create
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

    it("should fail validation when movieId is missing", () => {
        mockReq.body = {
            movieId: "",
            username: "TestName",
            rating: 3,
            comment: "Test comment",
        };
        const middleware: MiddlewareFunction = validateRequest(ratingSchemas.create);

        middleware(mockReq as Request, mockRes as Response, mockNext);

        expect(mockNext).not.toHaveBeenCalled();
        expect(mockRes.status).toHaveBeenCalledWith(HTTP_STATUS.BAD_REQUEST);
        expect(mockRes.json).toHaveBeenCalledWith({
            error: "Validation error: Body: Movie ID cannot be empty",
        });
    });

    it("should fail validation when rating is invalid value", () => {
        mockReq.body = {
            movieId: "Test ID",
            username: "TestName",
            rating: 4.3,
            comment: "Test comment",
        };
        const middleware: MiddlewareFunction = validateRequest(ratingSchemas.create);

        middleware(mockReq as Request, mockRes as Response, mockNext);

        expect(mockNext).not.toHaveBeenCalled();
        expect(mockRes.status).toHaveBeenCalledWith(HTTP_STATUS.BAD_REQUEST);
        expect(mockRes.json).toHaveBeenCalledWith({
            error: "Validation error: Body: Rating must be one of the allowed values: 0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5",
        });
    });

    it("should fail validation when rating ID param is empty", () => {
        mockReq.params = { id: "" };

        const middleware: MiddlewareFunction = validateRequest(ratingSchemas.getRatingById);

        middleware(mockReq as Request, mockRes as Response, mockNext);

        expect(mockNext).not.toHaveBeenCalled();
        expect(mockRes.status).toHaveBeenCalledWith(HTTP_STATUS.BAD_REQUEST);
    });
});