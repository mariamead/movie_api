import request from "supertest";
import { Request, Response, NextFunction } from "express";
import app from "../../src/app";
import * as movieController from "../../src/api/v1/controllers/movieController";
import { HTTP_STATUS } from "../../src/constants/httpConstants";


jest.mock("../../src/api/v1/controllers/movieController", () => ({
    getAllMovies: jest.fn((req, res) => res.status(HTTP_STATUS.OK).send()),
    getMovieById: jest.fn((req, res) => res.status(HTTP_STATUS.OK).send()),
    createMovie: jest.fn((req, res) => res.status(HTTP_STATUS.CREATED).send()),
    updateMovie: jest.fn((req, res) => res.status(HTTP_STATUS.OK).send()),
    deleteMovie: jest.fn((req, res) => res.status(HTTP_STATUS.OK).send()),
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

describe("Movie Routes", () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    describe("GET /api/v1/movies/", () => {
        it("should call getAllMovies controller", async () => {
            await request(app).get("/api/v1/movies/");
            expect(movieController.getAllMovies).toHaveBeenCalled();
        });
    });

     //get movie by ID
    describe("GET /api/v1/movies/:id", () => {
        it("should call getMovieById controller", async () => {
            await request(app)
            .get("/api/v1/movies/testId")
            .set("Authorization", "Bearer mockedToken");

            expect(movieController.getMovieById).toHaveBeenCalled();
        });

    });

    describe("POST /api/v1/movies/", () => {
        it("should call createMovie controller with valid data", async () => {
            const mockMovie = {
                title: "Test Item",
                description: "Test Description",
                genre: "Test genre"
            }; 

            await request(app)
            .post("/api/v1/movies/")
            .set("Authorization", "Bearer mockedToken")
            .send(mockMovie);
            expect(movieController.createMovie).toHaveBeenCalled();
        });
    });

    describe("PUT /api/v1/movies/:id", () => {
        it("should call updateMovie controller with valid data", async () => {
            const mockMovie = {
                title: "New Test Movie",
                description: " New Test Description",
                genre: "New Test genre",
            }; 

            await request(app)
            .put("/api/v1/movies/testId")
            .set("Authorization", "Bearer mockedToken")
            .send(mockMovie);
            expect(movieController.updateMovie).toHaveBeenCalled();
        });
    });

    describe("DELETE /api/v1/movies/:id", () => {
        it("should call deleteMovie controller with valid data", async () => {
            await request(app)
            .delete("/api/v1/movies/testId")
            .set("Authorization", "Bearer mockedToken");
            expect(movieController.deleteMovie).toHaveBeenCalled();
        });
    });
});