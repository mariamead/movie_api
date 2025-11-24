import * as watchlistService from "../../src/api/v1/services/watchlistService";
import * as firestoreRepository from "../../src/api/v1/repositories/firestoreRepository";
import { Watchlist, WatchStatus } from "../../src/api/v1/models/watchlistModel";



jest.mock("../../config/firebaseConfig", () => ({
  serviceAccount: {},
}));
jest.mock("../../src/api/v1/repositories/firestoreRepository");

describe("Watchlist Service", () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it("should get a Watchlist by ID successfully", async () => {
        //arrange
        const mockDocumentId: string = "test-watchlist-id";
        const mockWatchlistData: Watchlist = {
            id: mockDocumentId,
            username: "Test username",
            title: "Test title",
            status: WatchStatus.Watching,
            rating: 3,
            createdAt: new Date(),
        };

        (firestoreRepository.getDocumentById as jest.Mock).mockResolvedValue({
            id: mockDocumentId,
            data: () => mockWatchlistData,
        });

        //Act
        const result: Watchlist = await watchlistService.getWatchlistById(mockDocumentId);

        // Assert
        expect(firestoreRepository.getDocumentById).toHaveBeenCalledWith(
            "watchlists",
            mockDocumentId
        );
        expect(result).toEqual(expect.objectContaining({
            id: mockDocumentId,
            username: mockWatchlistData.username,
            title: mockWatchlistData.title,
            status: mockWatchlistData.status,
            rating: mockWatchlistData.rating,
            createdAt: mockWatchlistData.createdAt,
        }));
    });

        it("should get all Watchlists by username successfully", async () => {
        //arrange
        const mockUsername: string = "testUsername";
        const mockWatchlistData: Watchlist = {
            id: "Test-Id",
            username: mockUsername,
            title: "Test title",
            status: WatchStatus.Watching,
            rating: 3,
            createdAt: new Date(),
        };

        (firestoreRepository.getDocumentsByFieldValues as jest.Mock).mockResolvedValue({
             docs: [
                {
                    id: mockWatchlistData.id,
                    data: () => ({
                        username: mockWatchlistData.username,
                        title: mockWatchlistData.title,
                        status: mockWatchlistData.status,
                        rating: mockWatchlistData.rating,
                        createdAt: mockWatchlistData.createdAt,
                    }),
                },
            ],
        });

        //Act
        const result: Watchlist[] = await watchlistService.getAllWatchlistByUsername(mockUsername);

        // Assert
        expect(firestoreRepository.getDocumentsByFieldValues).toHaveBeenCalledWith(
            "watchlists",
            [{ fieldName: "username", fieldValue: mockUsername }]
        );
        expect(result).toEqual(
            expect.arrayContaining([
                expect.objectContaining({
                    id: mockWatchlistData.id,
                    username: mockUsername,
                    title: mockWatchlistData.title,
                    status: mockWatchlistData.status,
                    rating: mockWatchlistData.rating,
                    createdAt: mockWatchlistData.createdAt,
                }),
            ])
        );
    });

    it("should create a Watchlist successfully", async () => {
        // Arrange
        const mockDocumentId: string = "test-watchlist-id";
        const mockWatchlistData: {
            username: "Test username",
            title: "Test title",
            status: WatchStatus.Watching,
            rating: 3,
        } = {
            username: "Test username",
            title: "Test title",
            status: WatchStatus.Watching,
            rating: 3,
        };
        

        (firestoreRepository.createDocument as jest.Mock).mockResolvedValue(
            mockDocumentId
        );

        // Act
        const result: Watchlist = await watchlistService.createWatchlist(mockWatchlistData);

        // Assert
        expect(firestoreRepository.createDocument).toHaveBeenCalledWith(
            "watchlists",
            expect.objectContaining({
                title: mockWatchlistData.title,
                status: mockWatchlistData.status,
                rating: mockWatchlistData.rating,
                createdAt: expect.any(Date),
            })
        );
        expect(result.id).toBe(mockDocumentId);
        expect(result.title).toBe(mockWatchlistData.title);
        expect(result.status).toBe(mockWatchlistData.status);
        expect(result.rating).toBe(mockWatchlistData.rating);
    });

    it("should update a Watchlist successfully", async () => {
        // Arrange
        const mockDocumentId: string = "test-watchlist-id";
        const mockWatchlist: Watchlist = {
            id: mockDocumentId,
            username: "Test username",
            title: "Test Movie",
            status: WatchStatus.Watching,
            rating: 3,
            createdAt: new Date(),
        };

        const mockUpdateData: Pick<Watchlist, "status" | "rating"> = {
            status: WatchStatus.Watched,
            rating: 4,
        };
        // jest.spyOn creates a mock for a specific method/function on an object, in our example the itemService
        jest.spyOn(watchlistService, "getWatchlistById").mockResolvedValue(mockWatchlist);

        // jest.Mock replaces the auto-mocked version with our specific mocked implementation
        (firestoreRepository.updateDocument as jest.Mock).mockResolvedValue(
            mockDocumentId
        );

        // Act
        const result: Watchlist = await watchlistService.updateWatchlist(mockDocumentId, mockUpdateData);

        // Assert
        expect(watchlistService.getWatchlistById).toHaveBeenCalledWith(mockDocumentId);
        expect(firestoreRepository.updateDocument).toHaveBeenCalledWith(
            "watchlists",
            mockDocumentId,
            expect.objectContaining(mockUpdateData)
        );
        expect(result).toEqual(expect.objectContaining({
        id: mockDocumentId,
        ...mockUpdateData,
        }));
        
    });

    it("should delete a Watchlist successfully", async () => {
        // Arrange
        const mockDocumentId: string = "test-item-id";
        const mockWatchlist: Watchlist = {
            id: mockDocumentId,
            username: "Test username",
            title: "Test Movie",
            status: WatchStatus.Watching,
            rating: 3,
            createdAt: new Date()
        };

        // jest.spyOn creates a mock for a specific method/function on an object, in our example the itemService
        jest.spyOn(watchlistService, "getWatchlistById").mockResolvedValue(mockWatchlist);

        // jest.Mock replaces the auto-mocked version with our specific mocked implementation
        (firestoreRepository.deleteDocument as jest.Mock).mockResolvedValue(
            undefined
        );

        // Act
        await watchlistService.deleteWatchlist(mockDocumentId);

        // Assert
        expect(watchlistService.getWatchlistById).toHaveBeenCalledWith(mockDocumentId);
        expect(firestoreRepository.deleteDocument).toHaveBeenCalledWith(
            "watchlists",
            mockDocumentId
        );
    });

    it('should handle Delete errors', async () => {
      // Arrange
      const mockWatchlistId = "";
      const mockWatchlist: Watchlist = {
            id: "Test ID",
            username: "Test username",
            title: "Test Movie",
            status: WatchStatus.Watching,
            rating: 3,
            createdAt: new Date()
        };
      const mockError = new Error(`Watchlist with ID ${mockWatchlistId} not found`);

      jest.spyOn(watchlistService, "getWatchlistById").mockResolvedValue(mockWatchlist);
      jest.spyOn(watchlistService, "deleteWatchlist").mockRejectedValue(mockError);

      // Act & Assert
      await expect(watchlistService.deleteWatchlist(mockWatchlistId))
        .rejects.toThrow(`Watchlist with ID ${mockWatchlistId} not found`);
    });

    it('should handle Get Watchlist by ID errors', async () => {
      // Arrange
        const mockWatchlistId = "";
      
        const mockError = new Error(`Watchlist with ID ${mockWatchlistId} not found`);

      
        jest.spyOn(watchlistService, "getWatchlistById").mockRejectedValue(mockError);

      // Act & Assert
        await expect(watchlistService.getWatchlistById(mockWatchlistId))
            .rejects.toThrow(`Watchlist with ID ${mockWatchlistId} not found`);
    });

});