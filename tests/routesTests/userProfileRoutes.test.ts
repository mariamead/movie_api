import request from "supertest";
import { Request, Response, NextFunction } from "express";
import app from "../../src/app";
import * as userProfileController from "../../src/api/v1/controllers/userProfileController";
import { HTTP_STATUS } from "../../src/constants/httpConstants";




jest.mock("../../src/api/v1/controllers/userProfileController", () => ({
    getAllUserProfiles: jest.fn((req, res) => res.status(HTTP_STATUS.OK).send()),
    getUserProfileById: jest.fn((req, res) => res.status(HTTP_STATUS.OK).send()),
    getUserProfileByUsername: jest.fn((req, res) => res.status(HTTP_STATUS.OK).send()),
    createUserProfile: jest.fn((req, res) => res.status(HTTP_STATUS.CREATED).send()),
    updateUserProfile: jest.fn((req, res) => res.status(HTTP_STATUS.OK).send()),
    deleteUserProfile: jest.fn((req, res) => res.status(HTTP_STATUS.OK).send()),
}));

jest.mock("../../src/api/v1/middleware/authenticate", () => {
    return jest.fn((_req: Request, _res: Response, next: NextFunction) =>
        next()
    );
});

jest.mock("../../src/api/v1/middleware/authorize", () => {
    return jest.fn(
        (_mockOptions) => (_req: Request, _res: Response, next: NextFunction) =>
            next()
    );
});

jest.mock("../../src/api/v1/middleware/validate", () => ({
    validateRequest: jest.fn(() => (_req: any, _res: any, next: any) => next()),
}));

describe("User Profile Routes", () => {
    process.env.FIREBASE_PROJECT_ID = "test-project";
    process.env.NODE_ENV = "test";
    afterEach(() => {
        jest.clearAllMocks();
    });

    describe("GET /api/v1/userProfiles/", () => {
        it("should call getAllUserProfiles controller", async () => {
            await request(app).get("/api/v1/userProfiles/");
            expect(userProfileController.getAllUserProfiles).toHaveBeenCalled();
        });
    });

     //get rating by ID
    describe("GET /api/v1/userProfiles/:id", () => {
        it("should call getUserProfileById controller", async () => {
            await request(app)
            .get("/api/v1/userProfiles/testId")
            .set("Authorization", "Bearer mockedToken");

            expect(userProfileController.getUserProfileById).toHaveBeenCalled();
        });

    });

    describe("GET /api/v1/userProfiles/username/:username", () => {
        it("should call getUserProfileByUsername controller", async () => {
            await request(app)
            .get("/api/v1/userProfiles/username/testUsername")
            .set("Authorization", "Bearer mockedToken");

            expect(userProfileController.getUserProfileByUsername).toHaveBeenCalled();
        });

    });


    describe("POST /api/v1/userProfiles/", () => {
        it("should call createUserProfile controller with valid data", async () => {
            const mockUserProfile = {
                uid: "TestUID",
                username: "TestUsername",
                name: "Test name",
                email: "test@example.com",
            }; 

            await request(app)
            .post("/api/v1/userProfiles/")
            .set("Authorization", "Bearer mockedToken")
            .send(mockUserProfile);
            expect(userProfileController.createUserProfile).toHaveBeenCalled();
        });
    });

    describe("PUT /api/v1/userProfiles/:id", () => {
        it("should call updateProfile controller with valid data", async () => {
            const mockUserProfile = {
                name: "New Test name",
                email: "new@example.com",
            }; 

            await request(app)
            .put("/api/v1/userProfiles/testId")
            .set("Authorization", "Bearer mockedToken")
            .send(mockUserProfile);
            expect(userProfileController.updateUserProfile).toHaveBeenCalled();
        });
    });

    describe("DELETE /api/v1/userProfiles/:id", () => {
        it("should call deleteUserProfile controller with valid data", async () => {
            await request(app)
            .delete("/api/v1/userProfiles/testId")
            .set("Authorization", "Bearer mockedToken");
            expect(userProfileController.deleteUserProfile).toHaveBeenCalled();
        });
    });
});