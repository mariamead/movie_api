import userProfileEvent from "./userProfileEvents";
import { eventLogger } from "../middleware/logger";

userProfileEvent.on("newUserProfile", (userProfile) => {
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

userProfileEvent.on("updatedUserProfile", (userProfile) => {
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