import ratingEvent from "../emitters/ratingEvent";
import { eventLogger } from "../middleware/logger";
import { Rating } from "../models/ratingsModel";


/**
 * Handles the "newRating" event.
 * 
 * Triggered when a new rating is successfully created.
 * Logs newRating event using the applications event logger.
 * 
 * @param rating - The rating that was created 
 */
ratingEvent.on("newRating", (rating: Rating) => {
  if (!rating.id || !rating.movieId || !rating.username) {
    eventLogger.warn("Incomplete rating update received", { ratingId: rating.id });
    return;
  }

  const eventTime = new Date().toISOString();

  console.log(`New Rating Added: ${rating.username}`);
  //Add logging.
  eventLogger.info("New Rating added", {
    ratingId: rating.id,
    movieId: rating.movieId,
    username: rating.username,
    timestamp: eventTime,
  });

});

/**
 * Handles the "updatedRating" event.
 * 
 * Triggered when a rating is successfully updated.
 * Logs the userProfile event using the applications event logger
 * 
 * @param rating - The rating that was updated
 */
ratingEvent.on("updatedRating", (rating: Rating) => {
  if (!rating.id || !rating.movieId || !rating.username) {
    eventLogger.warn("Incomplete rating update received", { ratingId: rating.id });
    return;
  }

  const eventTime = new Date().toISOString();
  console.log(`Rating updated: ${rating.username}`);
  //Add logging.
  eventLogger.info("Rating updated", {
    ratingId: rating.id,
    movieId: rating.movieId,
    username: rating.username,
    timestamp: eventTime,
  });

});