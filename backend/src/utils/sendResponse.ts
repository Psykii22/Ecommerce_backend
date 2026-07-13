import type {ApiResponse} from '../types/index.js';
import type {Response} from 'express';
export const sendResponse = <T>(
    res: Response, statusCode: number,Payload: ApiResponse<T>) => {
        return res.status(statusCode).json(Payload);
};