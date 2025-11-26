import watchlistEvent from "../../src/api/v1/emitters/watchlistEvent";
import "../../src/api/v1/listeners/watchlistListener";
import { eventLogger } from "../../src/api/v1/middleware/logger";
import { Watchlist, WatchStatus } from "../../src/api/v1/models/watchlistModel";

jest.mock("../../src/api/v1/middleware/logger", () => ({
    eventLogger: {
        info: jest.fn(),
    },
}));

describe("watchlistEvent emitter listeners", () => {
    const testWatchlist: Watchlist = {
        id: "Test Id",
        username: "Test username",
        title: "Test title",
        status: WatchStatus.Watched,
        rating: 3,
        createdAt: new Date(),
    } as Watchlist;

    afterEach(() => {
        jest.clearAllMocks();
    });

    it("should call an eventLogger.info when 'newWatchlist' event is triggered", () => {
        watchlistEvent.emit("newWatchlist", testWatchlist);

        expect(eventLogger.info).toHaveBeenCalledWith(
            "New Watchlist added",
            expect.objectContaining({
                watchlistId: testWatchlist.id,
                title: testWatchlist.title,
                status: testWatchlist.status,
                timestamp: expect.any(String),  
            })
        );
    });

    it("should call eventLogger.info when 'updatedWatchlist' event is triggered", () => {
        watchlistEvent.emit("updatedWatchlist", testWatchlist);

        expect(eventLogger.info).toHaveBeenCalledWith(
            "Watchlist updated",
            expect.objectContaining({
                watchlistId: testWatchlist.id,
                title: testWatchlist.title,
                status: testWatchlist.status,
                timestamp: expect.any(String),
            })
        );
    })

});