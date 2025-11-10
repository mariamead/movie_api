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

- code example in JavaScript to receive the onMessage event, your app must define the Firebase messaging service worker in 
firebase-messaging-sw.js. Alternatively, you can provide an existing service worker to the SDK through getToken(): Promise<string>.
```javascript
import { initializeApp } from "firebase/app";
import { getMessaging } from "firebase/messaging/sw";

// Initialize the Firebase app in the service worker by passing in
// your app's Firebase config object.
// https://firebase.google.com/docs/web/setup#config-object
const firebaseApp = initializeApp({
  apiKey: 'api-key',
  authDomain: 'project-id.firebaseapp.com',
  databaseURL: 'https://project-id.firebaseio.com',
  projectId: 'project-id',
  storageBucket: 'project-id.appspot.com',
  messagingSenderId: 'sender-id',
  appId: 'app-id',
  measurementId: 'G-measurement-id',
});

// Retrieve an instance of Firebase Messaging so that it can handle background
// messages.
const messaging = getMessaging(firebaseApp);
```

### Google Cloud Storage Bucket
- This would be used to non document data such as images, videos, etc
- This is a paid service so I cannot integrate it into my application since it is pay as your use like most cloud services.
- To set it up you would need to have a Firebase project and have you application configured with a Firebase SDK
- https://firebase.google.com/docs/storage/web/start
- The cloud storage has its own SDK for initialization here is a code example:
```javascript
import { initializeApp } from "firebase/app";
import { getStorage } from "firebase/storage";

// TODO: Replace the following with your app's Firebase project configuration
// See: https://firebase.google.com/docs/web/learn-more#config-object
const firebaseConfig = {
  // ...
  storageBucket: 'BUCKET_NAME'
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);


// Initialize Cloud Storage and get a reference to the service
const storage = getStorage(app);
```

- This one would be nice to implement if I had access to this service. Since it is a paid service it would be used if your 
application was public and has users subscribe to your service, this way you only pay for the storage you use like with AWS.
This is similar to the S3 bucket we learn in our Cloud infrastructure class in which you can upload images or video files for 
storage. I would then integrate this with the Firestore collections and have my movie collections connected to the correct corresponding
movie file. I just wanted to research how this could be implemented even if I cannot chose this option at this time.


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