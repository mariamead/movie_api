import { Request, Response, NextFunction } from "express";
/**
 * Express types
 */
export type MiddlewareFunction = (
    req: Request,
    res: Response,
    next: NextFunction
) => void;