import { EventEmitter } from "events";

/**
 * Global Event Emitter instance for rating-related events.
 * 
 * This emitter is used for events such as:
 *  - "newRating"     → when a rating is successfully created
 *  - "updatedRating" → when a rating is successfully updated
 * 
 * There will be listeners that will subscribe to these events and perform
 * logging.
 * 
 */
const ratingEvent = new EventEmitter();

export default ratingEvent;