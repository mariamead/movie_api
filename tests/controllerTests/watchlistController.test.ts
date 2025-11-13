import { Request, Response, NextFunction } from "express";
import { HTTP_STATUS } from "../../src/constants/httpConstants";
import * as watchlistController from "../../src/api/v1/controllers/watchlistController";
import * as watchlistService from "../../src/api/v1/services/watchlistService";
import { Watchlist, WatchStatus } from "../../src/api/v1/models/watchlistModel";


jest.mock("../../config/firebaseConfig", () => ({
  serviceAccount: {},
}));

jest.mock("../../src/api/v1/services/watchlistService");


describe("Watchlist Controller", () => {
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

    describe("getAllWatchlists", () => {
        it("should handle successful operation", async () => {
            const mockWatchlist: Watchlist[] = [
                {
                    id: "Test id",
                    username: "Test username",
                    title: "Test title",
                    status: WatchStatus.Watched,
                    rating: 3,
                    createdAt: new Date(),
                },
            ];
            (watchlistService.getAllWatchlistItems as jest.Mock).mockReturnValue(mockWatchlist);

            await watchlistController.getAllWatchlistItems(
                mockReq as Request,
                mockRes as Response,
                mockNext
            );

            expect(mockRes.status).toHaveBeenCalledWith(HTTP_STATUS.OK);
            expect(mockRes.json).toHaveBeenCalledWith({
                message: "Watchlists successfully retrieved",
                status: "success",
                data: mockWatchlist,
            });
        });
    });

    describe("getWatchlistById", () => {
        it("should handle successful operation", async () => {
            const mockWatchlist: Watchlist = { 
                    id: "Test Id",
                    username: "Test username",
                    title: "Test title",
                    status: WatchStatus.Watched,
                    rating: 3,
                    createdAt: new Date(),
                };

                mockReq.params = { id: "Test id"};
            
            (watchlistService.getWatchlistById as jest.Mock).mockReturnValue(mockWatchlist);

            await watchlistController.getWatchlistById(
                mockReq as Request,
                mockRes as Response,
                mockNext
            );

            expect(mockRes.status).toHaveBeenCalledWith(HTTP_STATUS.OK);
            expect(mockRes.json).toHaveBeenCalledWith(expect.objectContaining({
                status: "success",
                message: "Watchlist successfully retrieved",
                data: mockWatchlist,
            }));
        });

        it("should return 400 when ID is missing", async () => {
            mockReq.params = {};

            await watchlistController.getWatchlistById(
                mockReq as Request,
                mockRes as Response,
                mockNext
            );

            expect(mockRes.status).toHaveBeenCalledWith(HTTP_STATUS.BAD_REQUEST);
            expect(mockRes.json).toHaveBeenCalledWith(expect.objectContaining({
                status: "error",
                error: expect.objectContaining({
                    message: "Missing watchlist ID",
                    code: undefined
                }),
            }));
        });

    });

    describe("createWatchlist", () => {
        it("should handle successful creation", async () => {
            const mockBody = {
                username: "Test username",
                title: "Test title",
                status: WatchStatus.Watched,
                rating: 3,
            };

            const mockWatchlist: Watchlist= {
                id: "test_id",
                createdAt: new Date(),
                ...mockBody,
            };

            mockReq.body = mockBody;
            (watchlistService.createWatchlist as jest.Mock).mockReturnValue(mockWatchlist);

            await watchlistController.createWatchlist(
                mockReq as Request,
                mockRes as Response,
                mockNext
            );

            expect(mockRes.status).toHaveBeenCalledWith(HTTP_STATUS.CREATED);
            expect(mockRes.json).toHaveBeenCalledWith({
                message: "Watchlist successfully created",
                data: mockWatchlist,
                status: "success",
            });
        });
    });

    describe("update Watchlist", () => {
        it("should handle successful operation", async () => {
            mockReq.params = { id: "Test id"};
            const mockBody = { 
                    status: WatchStatus.Watched,
                    rating: 4,
            };

            const mockWatchlist: Watchlist = {
                    id: "Test id",
                    username: "Test username",
                    title: "Test title",
                    status: WatchStatus.Watched,
                    rating: 4,
                    createdAt: new Date(),
            };

            mockReq.body = mockBody;
            (watchlistService.updateWatchlist as jest.Mock).mockReturnValue(mockWatchlist);

            await watchlistController.updateWatchlist(
                mockReq as Request,
                mockRes as Response,
                mockNext
            );

            expect(mockRes.status).toHaveBeenCalledWith(HTTP_STATUS.OK);
            expect(mockRes.json).toHaveBeenCalledWith(expect.objectContaining({
                status: "success",
                message: "Watchlist updated successfully",
                data: mockWatchlist,
            }));
        });

        it("should return 400 when body is missing status or rating", async () => {
            mockReq.params = { id: "Test id"};
            mockReq.body = {
                rating: 4,
             };

            await watchlistController.updateWatchlist(
                mockReq as Request,
                mockRes as Response,
                mockNext
            );

            expect(mockRes.status).toHaveBeenCalledWith(HTTP_STATUS.BAD_REQUEST);
            expect(mockRes.json).toHaveBeenCalledWith(expect.objectContaining({
                status: "error",
                error: expect.objectContaining({
                    message: "Missing field (status or rating) must be provided to update.",
                code: undefined,
                }),
                timestamp: new Date().toISOString(),
            }));
        });

    });



});