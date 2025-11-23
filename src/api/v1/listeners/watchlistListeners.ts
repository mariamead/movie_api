import watchlistEvent from "../emitters/watchlistEvent";
import { eventLogger } from "../middleware/logger";
import { Watchlist } from "../models/watchlistModel";

/**
 * Handles the "newWatchlist" event.
 * 
 * Triggered when a new watchlist is successfully created.
 * Logs newWatchlist event using the applications event logger.
 * 
 * @param watchlist - The watchlist that was created 
 */
watchlistEvent.on("newWatchlist", (watchlist: Watchlist) => {
  if (!watchlist.id || !watchlist.title || !watchlist.status) {
    eventLogger.warn("Incomplete watchlist create received", { id: watchlist.id });
    return;
  }
  // we could console.log here
  const eventTime = new Date().toISOString();
  console.log(`New Watchlist Added: ${watchlist.id}`);

  //Add logging.
  eventLogger.info("New Watchlist added", {
    watchlistId: watchlist.id,
    title: watchlist.title,
    status: watchlist.status,
    timestamp: eventTime,
  });

});

/**
 * Handles the "updatedWatchlist" event.
 * 
 * Triggered when a watchlist is successfully updated.
 * Logs the watchlist event using the applications event logger
 * 
 * @param watchlist - The watchlist that was updated
 */
watchlistEvent.on("updatedWatchlist", (watchlist: Watchlist) => {
  if (!watchlist.id || !watchlist.title || !watchlist.status) {
    eventLogger.warn("Incomplete watchlist update received", { id: watchlist.id });
    return;
  }
  // we could console.log here
  const eventTime = new Date().toISOString();
  console.log(`Watchlist updated: ${watchlist.id}`);
  //Add logging.
  eventLogger.info("Watchlist updated", {
    watchlistId: watchlist.id,
    title: watchlist.title,
    status: watchlist.status,
    timestamp: eventTime,
  });

});