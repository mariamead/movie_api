import { EventEmitter } from "events";

/**
 * Global Event Emitter instance for userProfile-related events.
 * 
 * This emitter is used for events such as:
 *  - "newUserProfile"     → when a userProfile is successfully created
 *  - "updateUserProfile" → when a userProfile is successfully updated
 * 
 * There will be listeners that will subscribe to these events and perform
 * logging.
 * 
 */
const userProfileEvent = new EventEmitter();

export default userProfileEvent;