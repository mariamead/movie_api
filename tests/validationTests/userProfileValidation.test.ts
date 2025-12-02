import { Request, Response, NextFunction } from "express";
import { validateRequest } from "../../src/api/v1/middleware/validate";
import { userProfileSchemas } from "../../src/api/v1/validations/userProfileValidation";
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

    it("should pass validation for valid userProfile data", () => {
        // Arrange
        mockReq.body = {
            username: "TestUsername",
            name: "Test name",
            email: "test@email.com",
        };
        mockRes.locals = { uid: "Firebase id" };
        const middleware: MiddlewareFunction = validateRequest(
            userProfileSchemas.create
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
            name: "Test name",
            email: "test@email.com",  
        };
        mockRes.locals = { uid: "Firebase id" };

        const middleware: MiddlewareFunction = validateRequest(
            userProfileSchemas.create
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

    it("should fail validation when username is too short", () => {
        mockReq.body = {
            username: "abc",
            name: "Test Name",
            email: "test@email.com",
        };
        mockRes.locals = { uid: "Firebase id" };

        const middleware: MiddlewareFunction = validateRequest(
            userProfileSchemas.create
        );

        middleware(mockReq as Request, mockRes as Response, mockNext);

        expect(mockNext).not.toHaveBeenCalled();
        expect(mockRes.status).toHaveBeenCalledWith(HTTP_STATUS.BAD_REQUEST);
        expect(mockRes.json).toHaveBeenCalledWith({
            error: "Validation error: Body: Username should have a minimum length of 5",
        });
    });

    it("should fail validation when email format is invalid", () => {
        mockReq.body = {
            username: "testUsername",
            name: "Test Name",
            email: "invalid-email",
        };
        mockRes.locals = { uid: "Firebase id" };
        
        const middleware: MiddlewareFunction = validateRequest(
            userProfileSchemas.create
        );

        middleware(mockReq as Request, mockRes as Response, mockNext);

        expect(mockNext).not.toHaveBeenCalled();
        expect(mockRes.status).toHaveBeenCalledWith(HTTP_STATUS.BAD_REQUEST);
        expect(mockRes.json).toHaveBeenCalledWith({
            error: "Validation error: Body: \"email\" must be a valid email",
        });
    });
});