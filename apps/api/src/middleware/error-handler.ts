import type { Request, Response, NextFunction } from 'express';
import { AppError } from '../utils/app-error.js';
import { z,ZodError } from 'zod';
export const errorHandler = (err:unknown , req: Request, res: Response, next: NextFunction)=>{
    if(err instanceof AppError){
        res.status(err.statusCode).json({
            success: false,
            code: err.code,
            message: err.message
        });
        return;
    }
    if(err instanceof ZodError){
        res.status(400).json({
            success: false,
            code: "VALIDATION_ERROR",
            message: "Invalid request data",
            details:z.flattenError(err).fieldErrors
        });
        return;
    }
    console.error("Unhandled error:", err);
    res.status(500).json({
        success: false,
        code: "INTERNAL_SERVER_ERROR",
        message:"An unexpected error occurred"
    }); 
}