# New Component Research and Planning

## Overview
Research that outlines potential new back-end components to enhance the movie API.

---

## Objective
-To research new components to integrate into the current API that was not covered within our learning objectives.

### Cloud Messaging using Firebase Admin SDK

- https://firebase.google.com/docs/cloud-messaging/send/admin-sdk 
- Enable the Cloud Messaging API in the Cloud Messaging settings page for your project.

-You can send messages to specific devices by passing the device's registration token here is an example from firebase:

```javascript
// This registration token comes from the client FCM SDKs.
const registrationToken = 'YOUR_REGISTRATION_TOKEN';

const message = {
  data: {
    score: '850',
    time: '2:45'
  },
  token: registrationToken
};

// Send a message to the device corresponding to the provided
// registration token.
getMessaging().send(message)
  .then((response) => {
    // Response is a message ID string.
    console.log('Successfully sent message:', response);
  })
  .catch((error) => {
    console.log('Error sending message:', error);
  });
  ```
-Note this is JavaScript and it would have to be adjusted for TypeScript
- On success, each send method returns a message ID. The Firebase Admin SDK returns the ID 
string in the format projects/{project_id}/messages/{message_id}.

- For Client-Side implementation example Web your client app needs to obtain FCM Registration Tokens. This needs to be done by 
requesting the FCM registration token for each device.
- Send tokens to Firestore, have the tokens stored in a designation Firestore collection or real-time database, linked to the
user who owns the device.
- Implement logic to receive and display the notifications sent by the cloud function. Need to setup Firebase messaging
in your client app and handle the onMessage or other events.
- I would like to implement this component to my application since I would want to notify users of new content that has been added to 
example the movie endpoint this way the user is notified an can check out if the new content is of interest. You would also add other 
event triggers depending on other endpoints added like if a movies were removed and they were attached to your watchlist. Messages to a user 
are easy ways to notify them to changes and other information they may need to know.

-This option might not have feasibly because a client application would have to be created in order to integrate this into my API and I do not think I 
will have enough time to research this and implement this in the alloted time. But it was interesting to research.


### Express-rate-limit for Basic Rate Limiting: 

-Adds rate limiting to endpoints to control API usage
- is an express middleware that limits repeated requests from the same IP within a time period.
- Can protect high-traffic endpoints like /movies or /userProfile
-You define a window of time example 15 minutes, then define the number of requests within that window.
if the limit is exceeded the response will become HTTP 429 TOO MANY REQUESTS.
- https://www.npmjs.com/package/express-rate-limit

```bash
npm install express-rate-limit
```

```javascript
import { rateLimit } from 'express-rate-limit'

const limiter = rateLimit({
	windowMs: 15 * 60 * 1000, // 15 minutes
	limit: 100, // Limit each IP to 100 requests per `window` (here, per 15 minutes).
	standardHeaders: 'draft-8', // draft-6: `RateLimit-*` headers; draft-7 & draft-8: combined `RateLimit` header
	legacyHeaders: false, // Disable the `X-RateLimit-*` headers.
	ipv6Subnet: 56, // Set to 60 or 64 to be less aggressive, or 52 or 48 to be more aggressive
	// store: ... , // Redis, Memcached, etc. See below.
})

// Apply the rate limiting middleware to all requests.
app.use(limiter)
```

- This is a good option to ensure your endpoints are not spammed and to protect them to brute force. This can be
implemented within the ratings endpoints so that people are not spamming this endpoint, or spamming the userProfile endpoint.
Firestore does have its own rate limiter as well but it is also important to protect your API as well. It is good idea to protect
the high traffic endpoints from being spammed.

# Internal notifications with event listeners using Event Emitters

- This would use Event emitters to log internally within the API a message that would appear in the console or could be added to log files.
- There could be a message stating that movies where added to the collections after a 201 response.
  - We would would add a listeners folder to this path ../src/api/v1/listeners/movieListener.ts (listener logic)
  - Then have a events folder with a path of ../src/api/v1/events/movieEvent.ts  (for the movie event emitter)
  - The event would then be integrated into the Service layer CRUD logic example in the createMovie function after the document is created 
  but before the return statement.
  - Then we have to import the listener into the app.ts file
  - Use the EventEmitter class to create and handle custom events 

- Here is an example of usage from  W3schools https://www.w3schools.com/nodejs/nodejs_events.asp in JavaScript creating an instance of EventEmitter class.
- Here is also documentation from node.js https://nodejs.org/api/events.html.
```javascript
// Import the events module
const EventEmitter = require('events');

// Create an event emitter instance
const myEmitter = new EventEmitter();

// Register an event listener
myEmitter.on('greet', () => {
  console.log('Hello there!');
});

// Emit the event
myEmitter.emit('greet'); // Outputs: Hello there!
```
- For my project I would have to use TypeScript:
```TypeScript
// In /src/api/v1/events/movieEvent.ts for create an instance of the Emitter Class.
import { EventEmitter } from "events";

const movieEmitter = new EventEmitter();

export default movieEvent;
```

- Then we need listener logic for our notifications
- Eaxmple provided by W3schools

```javascript
const EventEmitter = require('events');
const emitter = new EventEmitter();

// This listener will be called only once
emitter.once('connection', () => {
  console.log('First connection established');
});

emitter.emit('connection'); // This will trigger the listener
emitter.emit('connection'); // This won't trigger the listener again
```
- For my code with TypeScript:

```TypeScript
// In /scr/api/v1/listeners/movieListener.ts
import movieEmitter from "../events/movieEvent";

movieEvent.on("newMovie", () => {
  // we could console.log here
  console.log("New Movie Added: movie.title");
  //Add logging or notifications here.
});
```
- Then this would have to be integrated into the service layer createMovie function
```TypeScript
export const createMovie = async (movieData: {
    title: string,
    description: string,
    genre: string,
    rating?: number
}): Promise<Movie> => {
    const dateNow = new Date();
    const newMovie: Partial<Movie> ={
        ...movieData,
        createdAt: dateNow
    };

    const movieId: string = await createDocument<Movie>(COLLECTION, newMovie);
    const createdMovie: Movie = structuredClone({ id: movieId, ... newMovie} as Movie);

    // emit the event here after creation
    movieEvent.emit("newMovie", createdMovie); 

    return structuredClone(createdMovie);

};
```

- Then we need to import the listener to the app.ts file
```TypeScript
//here is an example
import express from "express";
import"../src/ap1/v1/listener/movieListener";
// plus any other imports for the rest of the application.
```
This is a rough idea of how I would integrate this into my application but I may need some more time to see if I can
refine a better interface for events since I may have different events that are triggered with different messages on other endpoints.

I then added event logging using winston to log events in a file. I already have morgan logging for requests but I needed something
else to log events as morgan cannot do that. I found information about winston from here: https://www.npmjs.com/package/winston 
```javascript
const winston = require('winston');

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  defaultMeta: { service: 'user-service' },
  transports: [
    //
    // - Write all logs with importance level of `error` or higher to `error.log`
    //   (i.e., error, fatal, but not other levels)
    //
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    //
    // - Write all logs with importance level of `info` or higher to `combined.log`
    //   (i.e., fatal, error, warn, and info, but not trace)
    //
    new winston.transports.File({ filename: 'combined.log' }),
  ],
});

//
// If we're not in production then log to the `console` with the format:
// `${info.level}: ${info.message} JSON.stringify({ ...rest }) `
//
if (process.env.NODE_ENV !== 'production') {
  logger.add(new winston.transports.Console({
    format: winston.format.simple(),
  }));
}
```

- This was the example provided that I then used with TypeScript in my logging middleware file after my morgan logging.
- I then added this to my listeners to log the events with only the information I chose to log.

```TypeScript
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
```