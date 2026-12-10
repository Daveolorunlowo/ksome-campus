import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { AppError } from '../utils/appError';
import prisma from '../utils/prismaClient';

interface JwtPayload {
  id: string;
}

// Extend Express Request object to include user
declare global {
  namespace Express {
    interface Request {
      user?: any;
    }
  }
}

export const protect = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    // DEVELOPMENT BYPASS
    let mockUser = await prisma.user.findFirst();
    if (!mockUser) {
      mockUser = await prisma.user.create({
        data: {
          id: 'test-user-id',
          name: 'Alex David',
          email: 'alex.david@student.campus.edu.ng',
          password: 'hashedpassword',
          phoneNumber: '+234 800 000 0000',
          role: 'STUDENT',
        }
      });
    }
    req.user = {
      ...mockUser,
      role: 'ADMIN', // Grants both STUDENT and RUNNER permissions in dev bypass
    };
    next();
  } catch (error) {
    next(new AppError('Invalid token or token expired', 401));
  }
};

export const restrictTo = (...roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return next(
        new AppError('You do not have permission to perform this action', 403)
      );
    }
    next();
  };
};
