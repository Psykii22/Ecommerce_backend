import bcrypt from 'bcrypt';
import crypto from 'crypto';
import { Response } from 'express';
import prisma from '../lib/prisma.js';
//asynchronous hashing of password using bcrypt
export const hashPassword = async (password: string): Promise<string> => {
    return await bcrypt.hash(password, 12);
}



export const comparePassword = async (password: string, hashedPassword: string): Promise<boolean> => {
    return await bcrypt.compare(password, hashedPassword);
}

//synchronous hashing of refresh token using sha256
//why we want synchronous hashing of refresh token using sha256 because we want to ensure that the refresh token is hashed before it is stored in the database. This is important for security reasons, as it prevents attackers from being able to access the refresh token if they gain access to the database. By hashing the refresh token synchronously, we can ensure that it is always hashed before it is stored, regardless of any asynchronous operations that may be happening in the application.
export const hashRefreshToken= (refreshToken:string)=> {
    return crypto.createHash('sha256').update(refreshToken).digest('hex');
}

//we now store the access token and the refresh token in the cookies
export const setCookies=(
    res:Response,
    accessToken:string,
    refreshToken:string
)=>{
    const isProduction = process.env.NODE_ENV === 'production';
    res.cookie('accessToken', accessToken, {
        httpOnly: true,
        secure: isProduction,
        sameSite: isProduction ? 'none' : 'lax',
        maxAge: 15 * 60 * 1000, // 15 minutes
    });
    res.cookie('refreshToken', refreshToken, {
        httpOnly: true,
        secure: isProduction,
        sameSite: isProduction ? 'none' : 'lax',
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });
}


export const destroyCookies=(res:Response)=>{
    res.clearCookie('accessToken');
    res.clearCookie('refreshToken');
}
export const getUserById = async (userId: string) => {
  const user = await prisma.user.findUnique({
    where: {
      id: userId,
    },
    select: {
      firstName: true,
      lastName: true,
      email: true,
      role: true,
      phoneNumber: true,
    },
  });

  return user;
};