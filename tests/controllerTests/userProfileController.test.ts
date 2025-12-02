import { Request, Response, NextFunction } from "express";
import { HTTP_STATUS } from "../../src/constants/httpConstants";
import * as userProfileController from "../../src/api/v1/controllers/userProfileController";
import * as userProfileService from "../../src/api/v1/services/userProfileService";
import { UserProfile } from "../../src/api/v1/models/userProfileModel";

jest.mock("../../config/firebaseConfig", () => ({
  serviceAccount: {},
}));

jest.mock("../../src/api/v1/services/userProfileService");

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

    describe("getAllUserProfiles", () => {
        it("should handle successful operation", async () => {
            const mockUserProfile: UserProfile[] = [
                {
                    id: "Test id",
                    uid: "Firebase id",
                    username: "test username",
                    name: "Test name",
                    email: "Test email",
                    createdAt: new Date(),
                },
            ];
            (userProfileService.getAllUserProfiles as jest.Mock).mockReturnValue(mockUserProfile);

            await userProfileController.getAllUserProfiles(
                mockReq as Request,
                mockRes as Response,
                mockNext
            );

            expect(mockRes.status).toHaveBeenCalledWith(HTTP_STATUS.OK);
            expect(mockRes.json).toHaveBeenCalledWith({
                message: "User profile successfully retrieved",
                status: "success",
                data: mockUserProfile,
            });
        });
    });

    describe("getUserProfileById", () => {
        it("should handle successful operation", async () => {
            const mockUserProfile: UserProfile = { 
                    id: "Test id",
                    uid: "Firebase id",
                    username: "test username",
                    name: "Test name",
                    email: "Test email",
                    createdAt: new Date(),
                };

                mockReq.params = { id: "Test id"};
            
            (userProfileService.getUserProfileById as jest.Mock).mockReturnValue(mockUserProfile);

            await userProfileController.getUserProfileById(
                mockReq as Request,
                mockRes as Response,
                mockNext
            );

            expect(mockRes.status).toHaveBeenCalledWith(HTTP_STATUS.OK);
            expect(mockRes.json).toHaveBeenCalledWith(expect.objectContaining({
                status: "success",
                message: "User profile successfully retrieved",
                data: mockUserProfile,
            }));
        });
    
        it("should return 400 when ID is missing", async () => {
            mockReq.params = {};

            await userProfileController.getUserProfileById(
                mockReq as Request,
                mockRes as Response,
                mockNext
            );

            expect(mockRes.status).toHaveBeenCalledWith(HTTP_STATUS.BAD_REQUEST);
            expect(mockRes.json).toHaveBeenCalledWith(expect.objectContaining({
                status: "error",
                error: expect.objectContaining({
                    message: "Missing user profile ID",
                    code: undefined
                }),
                timestamp: expect.any(String),
            }));
        });

    });

    describe("getUserProfileByUsername", () => {
        it("should handle successful operation", async () => {
            const mockUserProfile: UserProfile = { 
                    id: "Test id",
                    uid: "Firebase id",
                    username: "test username",
                    name: "Test name",
                    email: "Test email",
                    createdAt: new Date(),
                };

                mockReq.params = { username: "TestUsername"};
            
            (userProfileService.getUserProfileByUsername as jest.Mock).mockReturnValue(mockUserProfile);

            await userProfileController.getUserProfileByUsername(
                mockReq as Request,
                mockRes as Response,
                mockNext
            );

            expect(mockRes.status).toHaveBeenCalledWith(HTTP_STATUS.OK);
            expect(mockRes.json).toHaveBeenCalledWith(expect.objectContaining({
                status: "success",
                message: "User profile successfully retrieved",
                data: mockUserProfile,
            }));
        });

        it("should return 400 when ID is missing", async () => {
            mockReq.params = {};

            await userProfileController.getUserProfileByUsername(
                mockReq as Request,
                mockRes as Response,
                mockNext
            );

            expect(mockRes.status).toHaveBeenCalledWith(HTTP_STATUS.BAD_REQUEST);
            expect(mockRes.json).toHaveBeenCalledWith(expect.objectContaining({
                status: "error",
                error: expect.objectContaining({
                    message: "Missing user profile username",
                    code: undefined
                }),
                timestamp: expect.any(String),
            }));
        });
    });

    describe("createUserProfile", () => {
        it("should handle successful creation", async () => {
            const mockBody = {
                username: "Test username",
                name: "Test name",
                email: "Test email",
            };

            const mockUserProfile: UserProfile = {
                id: "Test id",
                uid: "Firebase id",
                username: "test username",
                name: "Test name",
                email: "Test email",
                createdAt: new Date(),
            };

            mockReq.body = mockBody;
            mockRes.locals = { uid: "Firebase id" };
            
            (userProfileService.createUserProfile as jest.Mock).mockReturnValue(mockUserProfile);

            await userProfileController.createUserProfile(
                mockReq as Request,
                mockRes as Response,
                mockNext
            );

            expect(mockRes.status).toHaveBeenCalledWith(HTTP_STATUS.CREATED);
            expect(mockRes.json).toHaveBeenCalledWith({
                message: "User profile created successfully",
                data: mockUserProfile,
                status: "success",
            });
        });
    });

    describe("update UserProfile", () => {
        it("should handle successful operation", async () => {
            mockReq.params = { id: "Test id"};
            const mockBody = { 
                username: "Test username",
                    name: "Test new name",
                    email: "Test new Email",
            };

            const mockUserProfile: UserProfile = {
                    id: "Test id",
                    uid: "Firebase id",
                    username: "test username",
                    name: "Test name",
                    email: "Test email",
                    createdAt: new Date(),
            };

            mockReq.body = mockBody;
            (userProfileService.updateUserProfile as jest.Mock).mockReturnValue(mockUserProfile);

            await userProfileController.updateUserProfile(
                mockReq as Request,
                mockRes as Response,
                mockNext
            );

            expect(mockRes.status).toHaveBeenCalledWith(HTTP_STATUS.OK);
            expect(mockRes.json).toHaveBeenCalledWith(expect.objectContaining({
                status: "success",
                message: "User profile updated successfully",
                data: mockUserProfile,
            }));
        });

        it("should return 400 when body is missing name and or email", async () => {
            mockReq.params = { id: "Test id"};
            mockReq.body = {
                name: "Test name",
             };

            await userProfileController.updateUserProfile(
                mockReq as Request,
                mockRes as Response,
                mockNext
            );

            expect(mockRes.status).toHaveBeenCalledWith(HTTP_STATUS.BAD_REQUEST);
            expect(mockRes.json).toHaveBeenCalledWith(expect.objectContaining({
                status: "error",
                error: expect.objectContaining({
                    message: "Missing field (name or email) must be provided to update user profile",
                code: undefined,
                }),
            }));
        });

    });

});