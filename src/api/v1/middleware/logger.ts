import morgan from "morgan";
import fs, {WriteStream} from "fs";
import path from "path";
import winston, { Logger } from "winston";
import { Request, RequestHandler, Response } from "express";

// ensure the logs directory actually exists '/logs'
const logsDirectory: string = path.join(__dirname, "../../../logs");
if (!fs.existsSync(logsDirectory)) {
    fs.mkdirSync(logsDirectory, { recursive: true });
}

// creating a write stream for access logs i.e. any time there is a request to my api. 'a' === append file
const accessLogStream: WriteStream  = fs.createWriteStream(
    path.join(logsDirectory, "access.log"),
    { flags: "a" }
);

// creating a write stream for error logs i.e. any request that is error level status codes. 'a' === append file
const errorLogStream: WriteStream = fs.createWriteStream(
    path.join(logsDirectory, "error.log"),
    { flags: "a" }
);

const accessLogger: RequestHandler = morgan("combined", { stream: accessLogStream });

// only logging requests if the status code is 4XX or 5XX codes (error level codes)
const errorLogger: RequestHandler = morgan("combined", {
    stream: errorLogStream,
    skip: (_req: Request, res: Response) => res.statusCode < 400,
});

const consoleLogger: RequestHandler = morgan("dev");

// Logger for event using Winston level info
const eventLogger: Logger = winston.createLogger({
    level: "info",
    format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.json()
    ),
    transports: [
        //writes logs to the file  "../../../logs"
        new winston.transports.File({ filename: path.join(logsDirectory, "success.log"), level: "info" }),
        new winston.transports.File({ filename: path.join(logsDirectory, "warn.log"), level: "warn" }),
    ],
});

// added if not in production will log to console with this format
// `${info.level}: ${info.message} JSON.stringify({ ...rest }) `
if (process.env.NODE_ENV !== 'production') {
  eventLogger.add(new winston.transports.Console({
    format: winston.format.simple(),
  }));
}

export { accessLogger, errorLogger, consoleLogger, eventLogger };