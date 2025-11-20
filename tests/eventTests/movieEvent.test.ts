import movieEvent from "../../src/api/v1/emitters/movieEvent";
import "../../src/api/v1/listeners/movieListener";
import { eventLogger } from "../../src/api/v1/middleware/logger";
import { Movie } from "../../src/api/v1/models/movieModel";

jest.mock("../../src/api/v1/middleware/logger", () => ({
    eventLogger: {
        info: jest.fn(),
    },
}));

describe("movieEvent emitter listeners", () => {
    const testMovie: Movie = {
        id: "Test id",
        title: "Test title",
        genre: "Test genre",
    } as Movie;

    afterEach(() => {
        jest.clearAllMocks();
    });

    it("should call an eventLogger.info when 'newMovie' event is triggered", () => {
        movieEvent.emit("newMovie", testMovie);

        expect(eventLogger.info).toHaveBeenCalledWith(
            "New Movie added",
            expect.objectContaining({
                movieId: testMovie.id,
                title: testMovie.title,
                genre: testMovie.genre,
                timestamp: expect.any(String),
            })
        );
    });

    it("should call eventLogger.info when 'deleteMovie' event is triggered", () => {
        movieEvent.emit("deletedMovie", testMovie);

        expect(eventLogger.info).toHaveBeenCalledWith(
            "Movie Removed",
            expect.objectContaining({
                movieId: testMovie.id,
                title: testMovie.title,
                genre: testMovie.genre,
                timestamp: expect.any(String),
            })
        );
    })

});