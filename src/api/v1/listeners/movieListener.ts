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
  if (!movie.id || !movie.title || !movie.genre) {
    eventLogger.warn("Incomplete movie create received", { id: movie.id });
    return;
  }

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
  if (!movie.id || !movie.title || !movie.genre) {
    eventLogger.warn("Incomplete movie delete received", { title: movie.title });
    return;
  }
  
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