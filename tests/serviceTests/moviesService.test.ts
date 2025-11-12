import * as moviesService from "../../src/api/v1/services/moviesService";
import * as firestoreRepository from "../../src/api/v1/repositories/firestoreRepository";
import { Movie } from "../../src/api/v1/models/movieModel";

jest.mock("../../config/firebaseConfig", () => ({
  serviceAccount: {},
}));
jest.mock("../../src/api/v1/repositories/firestoreRepository");

describe("Movies Service", () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it("should get a Movie by ID successfully", async () => {
        //arrange
        const mockDocumentId: string = "test-movie-id";
        const mockMovieData: Movie = {
            id: mockDocumentId,
            title: "Test title",
            description: "Test description",
            genre: "Test genre",
            rating: 3,
            createdAt: new Date(),
        };

        (firestoreRepository.getDocumentById as jest.Mock).mockResolvedValue({
            id: mockDocumentId,
            data: () => mockMovieData,
        });

        //Act
        const result: Movie = await moviesService.getMovieById(mockDocumentId);

        // Assert
        expect(firestoreRepository.getDocumentById).toHaveBeenCalledWith(
            "movies",
            mockDocumentId
        );
        expect(result).toEqual(expect.objectContaining({
            id: mockDocumentId,
            title: mockMovieData.title,
            description: mockMovieData.description,
            genre: mockMovieData.genre,
            rating: mockMovieData.rating,
            createdAt: mockMovieData.createdAt,
        }));
    });

    it("should create a Movie successfully", async () => {
        // Arrange
        const mockMovieData: {
            title: string;
            description: string;
            genre: string;
            rating?: number;
        } = {
            title: "Test Item",
            description: "Test Description",
            genre: "Test genre"
        };
        const mockDocumentId: string = "test-movie-id";

        (firestoreRepository.createDocument as jest.Mock).mockResolvedValue(
            mockDocumentId
        );

        // Act
        const result: Movie = await moviesService.createMovie(mockMovieData);

        // Assert
        expect(firestoreRepository.createDocument).toHaveBeenCalledWith(
            "movies",
            expect.objectContaining({
                title: mockMovieData.title,
                description: mockMovieData.description,
                genre: mockMovieData.genre,
                createdAt: expect.any(Date),
            })
        );
        expect(result.id).toBe(mockDocumentId);
        expect(result.title).toBe(mockMovieData.title);
        expect(result.description).toBe(mockMovieData.description);
        expect(result.genre).toBe(mockMovieData.genre);
    });

    it("should update a Movie successfully", async () => {
        // Arrange
        const mockDocumentId: string = "test-movie-id";
        const mockMovie: Movie = {
            id: mockDocumentId,
            title: "Test Movie",
            description: "Test Description",
            genre: "Test genre",
            createdAt: new Date(),
        };

        const mockUpdateData: Pick<Movie, "title" | "description" | "genre"> = {
            title: "New Test Movie",
            description: " New Test Description",
            genre: "New Test genre",
        }
        // jest.spyOn creates a mock for a specific method/function on an object, in our example the itemService
        jest.spyOn(moviesService, "getMovieById").mockResolvedValue(mockMovie);

        // jest.Mock replaces the auto-mocked version with our specific mocked implementation
        (firestoreRepository.updateDocument as jest.Mock).mockResolvedValue(
            mockDocumentId
        );

        // Act
        const result: Movie = await moviesService.updateMovie(mockDocumentId, mockUpdateData);

        // Assert
        expect(moviesService.getMovieById).toHaveBeenCalledWith(mockDocumentId);
        expect(firestoreRepository.updateDocument).toHaveBeenCalledWith(
            "movies",
            mockDocumentId,
            expect.objectContaining(mockUpdateData)
        );
        expect(result).toEqual(expect.objectContaining({
        id: mockDocumentId,
        ...mockUpdateData,
        }));
        
    });

    it("should delete a Movie successfully", async () => {
        // Arrange
        const mockDocumentId: string = "test-item-id";
        const mockMovie: Movie = {
            id: mockDocumentId,
            title: "Test title",
            description: "Test Description",
            genre: "Test genre",
            createdAt: new Date(),
        };

        // jest.spyOn creates a mock for a specific method/function on an object, in our example the itemService
        jest.spyOn(moviesService, "getMovieById").mockResolvedValue(mockMovie);

        // jest.Mock replaces the auto-mocked version with our specific mocked implementation
        (firestoreRepository.deleteDocument as jest.Mock).mockResolvedValue(
            undefined
        );

        // Act
        await moviesService.deleteMovie(mockDocumentId);

        // Assert
        expect(moviesService.getMovieById).toHaveBeenCalledWith(mockDocumentId);
        expect(firestoreRepository.deleteDocument).toHaveBeenCalledWith(
            "movies",
            mockDocumentId
        );
    });

    it('should handle Delete errors', async () => {
      // Arrange
      const mockMovieId = "";
      const mockMovie: Movie = {
            id: mockMovieId,
            title: "Test title",
            description: "Test Description",
            genre: "Test genre",
            createdAt: new Date(),
        };
      const mockError = new Error(`Movie with ID ${mockMovieId} not found`);

      jest.spyOn(moviesService, "getMovieById").mockResolvedValue(mockMovie);
      jest.spyOn(moviesService, "deleteMovie").mockRejectedValue(mockError);

      // Act & Assert
      await expect(moviesService.deleteMovie(mockMovieId))
        .rejects.toThrow(`Movie with ID ${mockMovieId} not found`);
    });

    it('should handle Get by ID errors', async () => {
      // Arrange
        const mockMovieId = "";
        const mockMovie: Movie = {
            id: mockMovieId,
            title: "Test title",
            description: "Test Description",
            genre: "Test genre",
            createdAt: new Date(),
        };
        const mockError = new Error(`Movie with ID ${mockMovieId} not found`);

      
        jest.spyOn(moviesService, "getMovieById").mockRejectedValue(mockError);

      // Act & Assert
        await expect(moviesService.deleteMovie(mockMovieId))
            .rejects.toThrow(`Movie with ID ${mockMovieId} not found`);
    });

});
