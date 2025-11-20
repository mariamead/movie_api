import movieEvent from "../emitters/movieEvent";
import { eventLogger } from "../middleware/logger";
import { Movie } from "../models/movieModel";

/**
 * Handles the "newMovie" event.
 * 
 * Triggered when a new movie is successfully created.
 * Logs movie event using the applications event logger.
 * 
 * @param movie - The movie that was created 
 */
movieEvent.on("newMovie", (movie: Movie) => {
  // we could console.log here
  const eventTime = new Date().toISOString();
  console.log(`New Movie Added: ${movie.title}`);
  //Add logging.
  eventLogger.info("New Movie added", {
    movieId: movie.id,
    title: movie.title,
    genre: movie.genre,
    timestamp: eventTime,
  });

});


/**
 * Handles the "deleteMovie" event.
 * 
 * Triggered when a movie is successfully deleted.
 * Logs the movie event using the applications event logger
 * 
 * @param movie - The movie that was deleted
 */
movieEvent.on("deletedMovie", (movie: Movie) => {
  // we could console.log here
  const eventTime = new Date().toISOString();
  console.log(`Movie Removed: ${movie.title}`);
  //Add logging.
  eventLogger.info("Movie Removed", {
    movieId: movie.id,
    title: movie.title,
    genre: movie.genre,
    timestamp: eventTime,
  });

});