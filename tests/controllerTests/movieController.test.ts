import { Request, Response, NextFunction } from "express";
import { HTTP_STATUS } from "../../src/constants/httpConstants";
import * as movieController from "../../src/api/v1/controllers/movieController";
import * as moviesService from "../../src/api/v1/services/moviesService";
import { Movie } from "../../src/api/v1/models/movieModel";
import { mock } from "node:test";

jest.mock("../../config/firebaseConfig", () => ({
  serviceAccount: {},
}));

jest.mock("../../src/api/v1/services/moviesService");


describe("Movie Controller", () => {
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

    describe("getAllMovies", () => {
        it("should handle successful operation", async () => {
            const mockMovie: Movie[] = [
                {
                    id: "1",
                    title: "Test title",
                    description: "Test description",
                    genre: "Test genre",
                    createdAt: new Date(),
                },
            ];
            (moviesService.getAllMovies as jest.Mock).mockReturnValue(mockMovie);

            await movieController.getAllMovies(
                mockReq as Request,
                mockRes as Response,
                mockNext
            );

            expect(mockRes.status).toHaveBeenCalledWith(HTTP_STATUS.OK);
            expect(mockRes.json).toHaveBeenCalledWith({
                message: "Movies successfully retrieved",
                status: "success",
                data: mockMovie,
            });
        });
    });

    describe("getMovieById", () => {
        it("should handle successful operation", async () => {
            const mockMovie: Movie = { 
                    id: "Test id",
                    title: "Test title",
                    description: "Test description",
                    genre: "Test genre",
                };

                mockReq.params = { id: "Test id"};
            
            (moviesService.getMovieById as jest.Mock).mockReturnValue(mockMovie);

            await movieController.getMovieById(
                mockReq as Request,
                mockRes as Response,
                mockNext
            );

            expect(mockRes.status).toHaveBeenCalledWith(HTTP_STATUS.OK);
            expect(mockRes.json).toHaveBeenCalledWith(expect.objectContaining({
                status: "success",
                message: "Movie retrieved successfully",
                data: mockMovie,
            }));
        });

        it("should return 400 when ID is missing", async () => {
            mockReq.params = {};

            await movieController.getMovieById(
                mockReq as Request,
                mockRes as Response,
                mockNext
            );

            expect(mockRes.status).toHaveBeenCalledWith(HTTP_STATUS.BAD_REQUEST);
            expect(mockRes.json).toHaveBeenCalledWith(expect.objectContaining({
                status: "error",
                error: expect.objectContaining({
                    message: "Missing movie id",
                    code: undefined
                }),
            }));
        });

    });

    describe("createMovie", () => {
        it("should handle successful creation", async () => {
            const mockBody = {
                title: "Test Item",
                description: "Test description",
                genre: "Test genre",
            };

            const mockMovie: Movie = {
                id: "test_id",
                createdAt: new Date(),
                ...mockBody,
            };

            mockReq.body = mockBody;
            (moviesService.createMovie as jest.Mock).mockReturnValue(mockMovie);

            await movieController.createMovie(
                mockReq as Request,
                mockRes as Response,
                mockNext
            );

            expect(mockRes.status).toHaveBeenCalledWith(HTTP_STATUS.CREATED);
            expect(mockRes.json).toHaveBeenCalledWith({
                message: "Movie created successfully",
                data: mockMovie,
                status: "success",
            });
        });
    });

    describe("updateEmployee", () => {
        it("should handle successful operation", async () => {
            mockReq.params = { id: "Test id"};
            const mockBody = { 
                    title: "Test new title",
                    description: "Test new description",
                    genre: "Test new genre",
            };

            const mockMovie: Movie = {
                    id: "Test id",
                    title: "Test title",
                    description: "Test description",
                    genre: "Test genre",
            };

            mockReq.body = mockBody;
            (moviesService.updateMovie as jest.Mock).mockReturnValue(mockMovie);

            await movieController.updateMovie(
                mockReq as Request,
                mockRes as Response,
                mockNext
            );

            expect(mockRes.status).toHaveBeenCalledWith(HTTP_STATUS.OK);
            expect(mockRes.json).toHaveBeenCalledWith(expect.objectContaining({
                status: "success",
                message: "Movie updated successfully",
                data: mockMovie,
            }));
        });

        it("should return 400 when body is missing description, title or genre", async () => {
            mockReq.params = { id: "Test id"};
            mockReq.body = {
                description: "Test description",
             };

            await movieController.updateMovie(
                mockReq as Request,
                mockRes as Response,
                mockNext
            );

            expect(mockRes.status).toHaveBeenCalledWith(HTTP_STATUS.BAD_REQUEST);
            expect(mockRes.json).toHaveBeenCalledWith(expect.objectContaining({
                status: "error",
                error: expect.objectContaining({
                    message: "Missing field (title, description, genre) must be provided to update movie",
                code: undefined,
                }),
            }));
        });

    });



});