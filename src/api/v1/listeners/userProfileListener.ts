import userProfileEvent from "../emitters/userProfileEvents";
import { eventLogger } from "../middleware/logger";
import { UserProfile } from "../models/userProfileModel";

/**
 * Handles the "newProfile" event.
 * 
 * Triggered when a new userProfile is successfully created.
 * Logs newUserProfile event using the applications event logger.
 * 
 * @param movie - The userProfile that was created 
 */
userProfileEvent.on("newUserProfile", (userProfile: UserProfile) => {
  // we could console.log here
  const eventTime = new Date().toISOString();
  console.log(`New User Profile Added: ${userProfile.username}`);
  //Add logging.
  eventLogger.info("New User Profile added", {
    id: userProfile.id,
    username: userProfile.username,
    timestamp: eventTime,
  });

});

/**
 * Handles the "updateUserProfile" event.
 * 
 * Triggered when a userProfile is successfully updated.
 * Logs the userProfile event using the applications event logger
 * 
 * @param movie - The userProfile that was updated
 */
userProfileEvent.on("updatedUserProfile", (userProfile: UserProfile) => {
  // we could console.log here
  const eventTime = new Date().toISOString();
  console.log(`User Profile updated: ${userProfile.username}`);
  //Add logging.
  eventLogger.info("User Profile updated", {
    id: userProfile.id,
    username: userProfile.username,
    timestamp: eventTime,
  });

});