import movieEvent from "./movieEvent";
import { eventLogger } from "../middleware/logger";

movieEvent.on("newMovie", (movie) => {
  // we could console.log here
  const eventTime = new Date().toISOString();
  console.log(`New Movie Added: ${movie.title}`);
  //Add logging.
  eventLogger.info("New Movie added", {
    movieId: movie.id,
    title: movie.title,
    timestamp: eventTime,
  });

});

movieEvent.on("deletedMovie", (movie) => {
  // we could console.log here
  const eventTime = new Date().toISOString();
  console.log(`Movie Removed: ${movie.title}`);
  //Add logging.
  eventLogger.info("Movie Removed", {
    movieId: movie.id,
    title: movie.title,
    timestamp: eventTime,
  });

});