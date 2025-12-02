import { EventEmitter } from "events";

/**
 * Global Event Emitter instance for watchlist-related events.
 * 
 * This emitter is used for events such as:
 *  - "newWatchlist"     → when a watchlist is successfully created
 *  - "updateWatchlist" → when a watchlist is successfully updated
 * 
 * There will be listeners that will subscribe to these events and perform
 * logging.
 * 
 */
const watchlistEvent = new EventEmitter();

export default watchlistEvent;