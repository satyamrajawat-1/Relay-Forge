import type { Request, Response, NextFunction } from 'express';
import { AppError } from '../utils/app-error.js';

export const notFoundHandler = (req: Request, res: Response, next: NextFunction) => {
    const error = new AppError(404, 'NOT_FOUND', `${req.method} and ${req.originalUrl} not found`);
    next(error);
}