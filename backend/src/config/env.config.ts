import dotenv from 'dotenv';
dotenv.config({
    path: "./.env"
});
export const NODE_ENV = process.env.NODE_ENV || "development";
export const PORT = process.env.PORT || 4000;

export const DATABASE_URL = process.env.DATABASE_URL || "postgresql://postgres:password@localhost:5432/ecommerce?schema=public";
export const FRONTEND_URL = process.env.FRONTEND_URL || "http://localhost:3000";

export const JWT_ACCESS_TOKEN_SECRET = process.env.JWT_ACCESS_TOKEN_SECRET;
export const JWT_ACCESS_TOKEN_EXPIRY = process.env.JWT_ACCESS_TOKEN_EXPIRY;
export const JWT_REFRESH_TOKEN_SECRET = process.env.JWT_REFRESH_TOKEN_SECRET;
export const JWT_REFRESH_TOKEN_EXPIRY = process.env.JWT_REFRESH_TOKEN_EXPIRY;

export const REDIS_HOST = process.env.REDIS_HOST;
export const REDIS_PORT = process.env.REDIS_PORT || 6379;

export const CLOUDINARY_CLOUD_NAME = process.env.CLOUDINARY_CLOUD_NAME;
export const CLOUDINARY_API_KEY = process.env.CLOUDINARY_API_KEY;
export const CLOUDINARY_API_SECRET = process.env.CLOUDINARY_API_SECRET;