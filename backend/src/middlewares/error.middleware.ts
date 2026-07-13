import type { Request, Response, NextFunction } from 'express';
import { NODE_ENV } from '../config/env.config.js';
export const globalErrorHandler = (
    err: any, req:Request, res: Response,next: NextFunction) => {
        let error = { ...err };
        error.message = error.message || 'Internal Server Error';
        error.statusCode = error.statusCode || 500;
        error.status = error.status || 'error';

        if(NODE_ENV === 'development'){
            return res.status(error.statusCode).json({
                status: error.status,
                message: error.message,
                stack: error.stack,
                error
            });
        }

        if(error.isOperational){
            return res.status(error.statusCode).json({
                status: error.status,
                message: error.message
            });
        }
return res.status(500).json({
    success: false,
    message: 'Something went wrong'
});
    }
