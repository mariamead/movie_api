import { Request, Response, NextFunction } from "express";
import { validateRequest } from "../../src/api/v1/middleware/validate";
import { movieSchema } from "../../src/api/v1/validations/movieValidation";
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

    it("should pass validation for valid movie data", () => {
        // Arrange
        mockReq.body = {
            title: "Valid Item",
            description: "Valid description",
            genre: "Valid genre"
        };
        const middleware: MiddlewareFunction = validateRequest(
            movieSchema.create
        );

        // Act
        middleware(mockReq as Request, mockRes as Response, mockNext);

        // Assert
        expect(mockNext).toHaveBeenCalled();
        expect(mockRes.status).not.toHaveBeenCalled();
    });

    it("should fail validation when title is empty string", () => {
        // Arrange
        mockReq.body = {
            title: "",
            description: "Valid description",
        };
        const middleware: MiddlewareFunction = validateRequest(
            movieSchema.create
        );

        // Act
        middleware(mockReq as Request, mockRes as Response, mockNext);

        // Assert
        expect(mockNext).not.toHaveBeenCalled();
        expect(mockRes.status).toHaveBeenCalledWith(HTTP_STATUS.BAD_REQUEST);
        expect(mockRes.json).toHaveBeenCalledWith({
            error: "Validation error: Body: Title cannot be empty, Body: Genre is required",
        });
    });
});