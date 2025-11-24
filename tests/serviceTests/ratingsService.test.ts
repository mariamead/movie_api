import * as ratingsService from "../../src/api/v1/services/ratingsService";
import * as firestoreRepository from "../../src/api/v1/repositories/firestoreRepository";
import { Rating } from "../../src/api/v1/models/ratingsModel";


jest.mock("../../config/firebaseConfig", () => ({
  serviceAccount: {},
}));
jest.mock("../../src/api/v1/repositories/firestoreRepository");

describe("Movies Service", () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it("should get a Rating by ID successfully", async () => {
        //arrange
        const mockDocumentId: string = "test-rating-id";
        const mockRatingData: Rating = {
            id: mockDocumentId,
            movieId: "Test movie ID",
            username: "Test username",
            rating: 3,
            comment: "Test comment",
            createdAt: new Date(),
        };

        (firestoreRepository.getDocumentById as jest.Mock).mockResolvedValue({
            id: mockDocumentId,
            data: () => mockRatingData,
        });

        //Act
        const result: Rating = await ratingsService.getRatingById(mockDocumentId);

        // Assert
        expect(firestoreRepository.getDocumentById).toHaveBeenCalledWith(
            "ratings",
            mockDocumentId
        );
        expect(result).toEqual(expect.objectContaining({
            id: mockDocumentId,
            movieId: mockRatingData.movieId,
            username: mockRatingData.username,
            rating: mockRatingData.rating,
            comment: mockRatingData.comment,
            createdAt: mockRatingData.createdAt,
        }));
    });

    it("should get all Ratings by username successfully", async () => {
            //arrange
            const mockUsername: string = "testUsername";
            const mockRatingData: Rating = {
                id: "Test-Id",
                movieId: "Test-Movie",
                username: mockUsername,
                rating: 3,
                comment: "Test comment",

                createdAt: new Date(),
            };
    
            (firestoreRepository.getDocumentsByFieldValues as jest.Mock).mockResolvedValue({
                 docs: [
                    {
                        id: mockRatingData.id,
                        data: () => ({
                            movieId: mockRatingData.movieId,
                            username: mockRatingData.username,
                            rating: mockRatingData.rating,
                            comment: mockRatingData.comment,
                            createdAt: mockRatingData.createdAt,
                        }),
                    },
                ],
            });
    
            //Act
            const result: Rating[] = await ratingsService.getAllRatingsByUsername(mockUsername);
    
            // Assert
            expect(firestoreRepository.getDocumentsByFieldValues).toHaveBeenCalledWith(
                "ratings",
                [{ fieldName: "username", fieldValue: mockUsername }]
            );
            expect(result).toEqual(
                expect.arrayContaining([
                    expect.objectContaining({
                        id: mockRatingData.id,
                        movieId: mockRatingData.movieId,
                        username: mockRatingData.username,
                        rating: mockRatingData.rating,
                        comment: mockRatingData.comment,
                        createdAt: mockRatingData.createdAt,
                    }),
                ])
            );
        });

    it("should create a Rating successfully", async () => {
        // Arrange
        const mockRatingData: {
            movieId: string;
            username: string;
            rating: number;
            comment?: string;
        } = {
            movieId: "Test movie ID",
            username: "Test username",
            rating: 3,
            comment: "Test comment",
    
        };
        const mockDocumentId: string = "test-rating-id";

        (firestoreRepository.createDocument as jest.Mock).mockResolvedValue(
            mockDocumentId
        );

        // Act
        const result: Rating = await ratingsService.createRating(mockRatingData);

        // Assert
        expect(firestoreRepository.createDocument).toHaveBeenCalledWith(
            "ratings",
            expect.objectContaining({
                username: mockRatingData.username,
                rating: mockRatingData.rating,
                comment: mockRatingData.comment,
                createdAt: expect.any(Date),
            })
        );
        expect(result.id).toBe(mockDocumentId);
        expect(result.username).toBe(mockRatingData.username);
        expect(result.rating).toBe(mockRatingData.rating);
        expect(result.comment).toBe(mockRatingData.comment);
    });

    it("should update a Rating successfully", async () => {
        // Arrange
        const mockDocumentId: string = "test-rating-id";
        const mockRating: Rating = {
            id: mockDocumentId,
            movieId: "Test movie ID",
            username: "Test username",
            rating: 3,
            comment: "Test comment",
            createdAt: new Date(),
        };

        const mockUpdateData: Pick<Rating, "rating" | "comment"> = {
            rating: 1,
            comment: " New Test comment",
        }
        // jest.spyOn creates a mock for a specific method/function on an object, in our example the itemService
        jest.spyOn(ratingsService, "getRatingById").mockResolvedValue(mockRating);

        // jest.Mock replaces the auto-mocked version with our specific mocked implementation
        (firestoreRepository.updateDocument as jest.Mock).mockResolvedValue(
            mockDocumentId
        );

        // Act
        const result: Rating = await ratingsService.updateRating(mockDocumentId, mockUpdateData);

        // Assert
        expect(ratingsService.getRatingById).toHaveBeenCalledWith(mockDocumentId);
        expect(firestoreRepository.updateDocument).toHaveBeenCalledWith(
            "ratings",
            mockDocumentId,
            expect.objectContaining(mockUpdateData)
        );
        expect(result).toEqual(expect.objectContaining({
        id: mockDocumentId,
        ...mockUpdateData,
        }));
        
    });

    it("should delete a Rating successfully", async () => {
        // Arrange
        const mockDocumentId: string = "test-rating-id";
        const mockRating: Rating = {
            id: mockDocumentId,
            movieId: "Test movie ID",
            username: "Test username",
            rating: 3,
            comment: "Test comment",
            createdAt: expect.any(Date),
        };

        // jest.spyOn creates a mock for a specific method/function on an object, in our example the itemService
        jest.spyOn(ratingsService, "getRatingById").mockResolvedValue(mockRating);

        // jest.Mock replaces the auto-mocked version with our specific mocked implementation
        (firestoreRepository.deleteDocument as jest.Mock).mockResolvedValue(
            undefined
        );

        // Act
        await ratingsService.deleteRating(mockDocumentId);

        // Assert
        expect(ratingsService.getRatingById).toHaveBeenCalledWith(mockDocumentId);
        expect(firestoreRepository.deleteDocument).toHaveBeenCalledWith(
            "ratings",
            mockDocumentId
        );
    });

    it('should handle Delete errors', async () => {
      // Arrange
      const mockDocumentId = "";
      const mockRating: Rating = {
            id: mockDocumentId,
            movieId: "Test movie ID",
            username: "Test username",
            rating: 3,
            comment: "Test comment",
            createdAt: expect.any(Date),
        };
      const mockError = new Error(`Rating with ID ${mockDocumentId} not found`);

      jest.spyOn(ratingsService, "getRatingById").mockResolvedValue(mockRating);
      jest.spyOn(ratingsService, "deleteRating").mockRejectedValue(mockError);

      // Act & Assert
      await expect(ratingsService.deleteRating(mockDocumentId))
        .rejects.toThrow(`Rating with ID ${mockDocumentId} not found`);
    });

    it('should handle Get by ID errors', async () => {
      // Arrange
        const mockDocumentId = "";
    
        const mockError = new Error(`Rating with ID ${mockDocumentId} not found`);

      
        jest.spyOn(ratingsService, "getRatingById").mockRejectedValue(mockError);

      // Act & Assert
        await expect(ratingsService.getRatingById(mockDocumentId))
            .rejects.toThrow(`Rating with ID ${mockDocumentId} not found`);
    });

});
