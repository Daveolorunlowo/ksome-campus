import { Request, Response, NextFunction } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import prisma from '../utils/prismaClient';
import { AppError } from '../utils/appError';

const signToken = (id: string) => {
  return jwt.sign({ id }, (process.env.JWT_SECRET || 'tradehive-secret-key-2026') as jwt.Secret, {
    expiresIn: (process.env.JWT_EXPIRES_IN || '90d') as any,
  });
};

export const register = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { name, email, password, phoneNumber, role, defaultHall } = req.body;

    if (!email || !email.includes('@')) {
      return next(new AppError('Please provide a valid email address', 400));
    }

    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return next(new AppError('Email already exists', 400));
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const newUser = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        phoneNumber,
        role: role || 'STUDENT',
        defaultHall,
      },
    });

    const token = signToken(newUser.id);

    // Remove password from output
    const userResponse = { ...newUser, password: undefined };

    res.status(201).json({
      status: 'success',
      token,
      data: {
        user: userResponse,
      },
    });
  } catch (error: any) {
    next(new AppError(error.message, 500));
  }
};

export const login = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return next(new AppError('Please provide email and password!', 400));
    }

    const user = await prisma.user.findUnique({ where: { email } });

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return next(new AppError('Incorrect email or password', 401));
    }

    const token = signToken(user.id);
    
    // Remove password from output
    const userResponse = { ...user, password: undefined };

    res.status(200).json({
      status: 'success',
      token,
      data: {
        user: userResponse,
      },
    });
  } catch (error: any) {
    next(new AppError(error.message, 500));
  }
};
