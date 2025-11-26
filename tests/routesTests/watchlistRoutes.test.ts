import request from "supertest";
import { Request, Response, NextFunction } from "express";
import app from "../../src/app";
import * as watchlistController from "../../src/api/v1/controllers/watchlistController";
import { HTTP_STATUS } from "../../src/constants/httpConstants";
import { WatchStatus } from "../../src/api/v1/models/watchlistModel";



jest.mock("../../src/api/v1/controllers/watchlistController", () => ({
    getAllWatchlistItems: jest.fn((req, res) => res.status(HTTP_STATUS.OK).send()),
    getAllWatchlistByUsername: jest.fn((req, res) => res.status(HTTP_STATUS.OK).send()),
    getWatchlistById: jest.fn((req, res) => res.status(HTTP_STATUS.OK).send()),
    createWatchlist: jest.fn((req, res) => res.status(HTTP_STATUS.CREATED).send()),
    updateWatchlist: jest.fn((req, res) => res.status(HTTP_STATUS.OK).send()),
    deleteWatchlist: jest.fn((req, res) => res.status(HTTP_STATUS.OK).send()),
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

describe("Watchlist Routes", () => {
    process.env.FIREBASE_PROJECT_ID = "test-project";
    process.env.NODE_ENV = "test";
    afterEach(() => {
        jest.clearAllMocks();
    });

    describe("GET /api/v1/watchlists/", () => {
        it("should call getAllWatchlistItems controller", async () => {
            await request(app).get("/api/v1/watchlists/");
            expect(watchlistController.getAllWatchlistItems).toHaveBeenCalled();
        });
    });

    describe("GET /api/v1/watchlists/userProfiles/:username", () => {
        it("should call getAllWatchlistByUsername controller", async () => {
            await request(app)
            .get("/api/v1/watchlists/userProfiles/testUsername")
            .set("Authorization", "Bearer mockedToken");

            expect(watchlistController.getAllWatchlistByUsername).toHaveBeenCalled();
        });

    });

     //get watchlist by ID
    describe("GET /api/v1/watchlists/:id", () => {
        it("should call getWatchlistById controller", async () => {
            await request(app)
            .get("/api/v1/watchlists/testId")
            .set("Authorization", "Bearer mockedToken");

            expect(watchlistController.getWatchlistById).toHaveBeenCalled();
        });

    });

    describe("GET /api/v1/watchlists/userProfiles/:username", () => {
        it("should call getWatchlistByUsername controller", async () => {
            await request(app)
            .get("/api/v1/watchlists/userProfiles/testUsername")
            .set("Authorization", "Bearer mockedToken");

            expect(watchlistController.getAllWatchlistByUsername).toHaveBeenCalled();
        });

    });

    describe("POST /api/v1/watchlists/", () => {
        it("should call createWatchlist controller with valid data", async () => {
            const mockWatchlist = {
                username: "TestUsername",
                title: "Test title",
                status: WatchStatus.Watching,
                rating: 3,
            }; 

            await request(app)
            .post("/api/v1/watchlists/")
            .set("Authorization", "Bearer mockedToken")
            .send(mockWatchlist);
            expect(watchlistController.createWatchlist).toHaveBeenCalled();
        });
    });

    describe("PUT /api/v1/watchlists/:id", () => {
        it("should call updateWatchlist controller with valid data", async () => {
            const mockWatchlist = {
                status: WatchStatus.Watched,
                rating: 4,
            }; 

            await request(app)
            .put("/api/v1/watchlists/testId")
            .set("Authorization", "Bearer mockedToken")
            .send(mockWatchlist);
            expect(watchlistController.updateWatchlist).toHaveBeenCalled();
        });
    });

    describe("DELETE /api/v1/watchlists/:id", () => {
        it("should call deleteWatchlist controller with valid data", async () => {
            await request(app)
            .delete("/api/v1/watchlists/testId")
            .set("Authorization", "Bearer mockedToken");
            expect(watchlistController.deleteWatchlist).toHaveBeenCalled();
        });
    });
});