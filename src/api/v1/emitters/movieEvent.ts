import { EventEmitter } from "events";

/**
 * Global Event Emitter instance for movie-related events.
 * 
 * This emitter is used for events such as:
 *  - "newMovie"     → when a movie is successfully created
 *  - "deletedMovie" → when a movie is successfully removed
 * 
 * There will be listeners that will subscribe to these events and perform
 * logging.
 * 
 */
const movieEvent = new EventEmitter();

export default movieEvent;