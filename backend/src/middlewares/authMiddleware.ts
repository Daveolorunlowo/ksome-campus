import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { User } from '@prisma/client';
import { AppError } from '../utils/appError';
import prisma from '../utils/prismaClient';
import { getJwtSecret } from '../utils/jwt';

interface JwtPayload {
  id: string;
}

declare global {
  namespace Express {
    interface Request {
      user?: User;
    }
  }
}

export const protect = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const authorization = req.headers.authorization;
  if (!authorization || !authorization.startsWith('Bearer ')) {
    return next(new AppError('Please log in to access this resource', 401));
  }

  let payload: JwtPayload;
  try {
    const verified = jwt.verify(
      authorization.slice('Bearer '.length),
      getJwtSecret()
    );
    if (typeof verified === 'string' || typeof verified.id !== 'string') {
      return next(new AppError('Invalid token or token expired', 401));
    }
    payload = verified as JwtPayload;
  } catch (error) {
    return next(new AppError('Invalid token or token expired', 401));
  }

  try {
    const user = await prisma.user.findUnique({ where: { id: payload.id } });
    if (!user || user.role === 'DELETED') {
      return next(new AppError('This account is no longer available', 401));
    }

    req.user = user;
    return next();
  } catch (error) {
    return next(error);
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
