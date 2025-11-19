import request from "supertest";
import app from "../../src/app";
import * as userProfileController from "../../src/api/v1/controllers/userProfileController";
import { HTTP_STATUS } from "../../src/constants/httpConstants";




jest.mock("../../src/api/v1/controllers/userProfileController", () => ({
    getAllUserProfiles: jest.fn((req, res) => res.status(HTTP_STATUS.OK).send()),
    getUserProfileById: jest.fn((req, res) => res.status(HTTP_STATUS.OK).send()),
    createUserProfile: jest.fn((req, res) => res.status(HTTP_STATUS.CREATED).send()),
    updateUserProfile: jest.fn((req, res) => res.status(HTTP_STATUS.OK).send()),
    deleteUserProfile: jest.fn((req, res) => res.status(HTTP_STATUS.OK).send()),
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

     //get movie by ID
    describe("GET /api/v1/userProfiles/:id", () => {
        it("should call getUserProfileById controller", async () => {
            await request(app).get("/api/v1/userProfiles/testId");

            expect(userProfileController.getUserProfileById).toHaveBeenCalled();
        });

    });

    describe("POST /api/v1/userProfiles/", () => {
        it("should call createUserProfile controller with valid data", async () => {
            const mockUserProfile = {
                username: "TestUsername",
                name: "Test name",
                email: "test@example.com",
            }; 

            await request(app).post("/api/v1/userProfiles/").send(mockUserProfile);
            expect(userProfileController.createUserProfile).toHaveBeenCalled();
        });
    });

    describe("PUT /api/v1/userProfiles/:id", () => {
        it("should call updateProfile controller with valid data", async () => {
            const mockUserProfile = {
                name: "New Test name",
                email: " New Test email",
            }; 

            await request(app).put("/api/v1/userProfiles/testId").send(mockUserProfile);
            expect(userProfileController.updateUserProfile).toHaveBeenCalled();
        });
    });

    describe("DELETE /api/v1/userProfiles/:id", () => {
        it("should call deleteUserProfile controller with valid data", async () => {
            await request(app).delete("/api/v1/userProfiles/testId");
            expect(userProfileController.deleteUserProfile).toHaveBeenCalled();
        });
    });
});