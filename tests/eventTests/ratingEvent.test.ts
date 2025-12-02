import ratingEvent from "../../src/api/v1/emitters/ratingEvent";
import "../../src/api/v1/listeners/ratingListener";
import { eventLogger } from "../../src/api/v1/middleware/logger";
import { Rating } from "../../src/api/v1/models/ratingsModel";

jest.mock("../../src/api/v1/middleware/logger", () => ({
    eventLogger: {
        info: jest.fn(),
    },
}));

describe("movieEvent emitter listeners", () => {
    const testRating: Rating = {
        id: "Test Id",
        movieId: "Test Movie Id",
        username: "testUsername",
        rating: 3,
    } as Rating;

    afterEach(() => {
        jest.clearAllMocks();
    });

    it("should call an eventLogger.info when 'newRating' event is triggered", () => {
        ratingEvent.emit("newRating", testRating);

        expect(eventLogger.info).toHaveBeenCalledWith(
            "New Rating added",
            expect.objectContaining({
                ratingId: testRating.id,
                movieId: testRating.movieId,
                username: testRating.username,
                timestamp: expect.any(String),
            })
        );
    });

    it("should call eventLogger.info when 'updatedRating' event is triggered", () => {
        ratingEvent.emit("updatedRating", testRating);

        expect(eventLogger.info).toHaveBeenCalledWith(
            "Rating updated",
            expect.objectContaining({
                ratingId: testRating.id,
                movieId: testRating.movieId,
                username: testRating.username,
                timestamp: expect.any(String),
            })
        );
    })

});