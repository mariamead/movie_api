import app from "./app";

import { Server } from "http";
/**
 * The port on which the server will listen.
 * Port: 3000
 */
const PORT: string | 3000 = process.env.PORT || 3000;

/**
 * Start the HTTP server and listening to requests.
 */
const server: Server = app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});


export default server;