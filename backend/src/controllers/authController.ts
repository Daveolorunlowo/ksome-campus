import { Request, Response, NextFunction } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { randomBytes } from 'crypto';
import prisma from '../utils/prismaClient';
import { AppError } from '../utils/appError';
import { getJwtSecret } from '../utils/jwt';

const signToken = (id: string) => {
  return jwt.sign({ id }, getJwtSecret(), {
    expiresIn: (process.env.JWT_EXPIRES_IN || '90d') as jwt.SignOptions['expiresIn'],
  });
};

export const register = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { name, email, password, phoneNumber, role, defaultHall } = req.body;
    const normalizedEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';

    if (!normalizedEmail || !normalizedEmail.includes('@')) {
      return next(new AppError('Please provide a valid email address', 400));
    }
    if (typeof name !== 'string' || !name.trim() || typeof password !== 'string' || password.length < 6) {
      return next(new AppError('Please provide a name and a password of at least 6 characters', 400));
    }
    if (role && !['BUYER', 'SELLER', 'STUDENT'].includes(role)) {
      return next(new AppError('Invalid account type', 400));
    }

    const existingUser = await prisma.user.findUnique({ where: { email: normalizedEmail } });
    if (existingUser) {
      return next(new AppError('Email already exists', 400));
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const newUser = await prisma.user.create({
      data: {
        name: name.trim(),
        email: normalizedEmail,
        password: hashedPassword,
        phoneNumber: typeof phoneNumber === 'string' ? phoneNumber.trim() : '',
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
    const normalizedEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';

    if (!normalizedEmail || typeof password !== 'string' || !password) {
      return next(new AppError('Please provide email and password!', 400));
    }

    const user = await prisma.user.findUnique({ where: { email: normalizedEmail } });

    if (!user || user.role === 'DELETED' || !(await bcrypt.compare(password, user.password))) {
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

export const getMe = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { password, ...user } = req.user!;
    res.status(200).json({ status: 'success', data: { user } });
  } catch (error: any) {
    next(new AppError(error.message, 500));
  }
};

export const updateMe = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { name, email, phoneNumber, defaultHall } = req.body;
    const updates: {
      name?: string;
      email?: string;
      phoneNumber?: string;
      defaultHall?: string | null;
    } = {};

    if (name !== undefined) {
      if (typeof name !== 'string' || !name.trim()) {
        return next(new AppError('Name cannot be empty', 400));
      }
      updates.name = name.trim();
    }

    if (email !== undefined) {
      if (typeof email !== 'string' || !email.trim().includes('@')) {
        return next(new AppError('Please provide a valid email address', 400));
      }
      updates.email = email.trim().toLowerCase();
    }

    if (phoneNumber !== undefined) {
      if (typeof phoneNumber !== 'string') {
        return next(new AppError('Phone number must be text', 400));
      }
      updates.phoneNumber = phoneNumber.trim();
    }

    if (defaultHall !== undefined) {
      if (defaultHall !== null && typeof defaultHall !== 'string') {
        return next(new AppError('Default location must be text', 400));
      }
      updates.defaultHall = typeof defaultHall === 'string' ? defaultHall.trim() || null : null;
    }

    if (Object.keys(updates).length === 0) {
      return next(new AppError('Provide at least one profile field to update', 400));
    }

    if (updates.email) {
      const existingUser = await prisma.user.findUnique({ where: { email: updates.email } });
      if (existingUser && existingUser.id !== req.user!.id) {
        return next(new AppError('Email already exists', 400));
      }
    }

    const updatedUser = await prisma.user.update({
      where: { id: req.user!.id },
      data: updates,
    });
    const { password, ...user } = updatedUser;

    res.status(200).json({ status: 'success', data: { user } });
  } catch (error: any) {
    next(new AppError(error.message, 500));
  }
};

export const changePassword = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { currentPassword, newPassword } = req.body;
    if (typeof currentPassword !== 'string' || typeof newPassword !== 'string') {
      return next(new AppError('Please provide your current and new password', 400));
    }
    if (newPassword.length < 8) {
      return next(new AppError('New password must be at least 8 characters', 400));
    }
    if (!(await bcrypt.compare(currentPassword, req.user!.password))) {
      return next(new AppError('Current password is incorrect', 401));
    }

    const password = await bcrypt.hash(newPassword, 12);
    await prisma.user.update({
      where: { id: req.user!.id },
      data: { password },
    });

    res.status(200).json({ status: 'success', message: 'Password updated successfully' });
  } catch (error: any) {
    next(new AppError(error.message, 500));
  }
};

export const deleteMe = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { currentPassword, confirmation } = req.body;
    if (typeof currentPassword !== 'string' || confirmation !== 'DELETE') {
      return next(new AppError('Enter your password and type DELETE to confirm', 400));
    }
    if (!(await bcrypt.compare(currentPassword, req.user!.password))) {
      return next(new AppError('Current password is incorrect', 401));
    }

    const deletedEmail = `deleted-${req.user!.id}@deleted.tradehive.invalid`;
    const password = await bcrypt.hash(randomBytes(32).toString('hex'), 12);
    const originalName = req.user!.name;
    const originalPhone = req.user!.phoneNumber;

    await prisma.$transaction([
      prisma.notification.deleteMany({ where: { userId: req.user!.id } }),
      prisma.product.updateMany({
        where: { sellerName: originalName, sellerPhone: originalPhone },
        data: { sellerName: 'Deleted Account', sellerDepartment: '', sellerPhone: '' },
      }),
      prisma.offer.updateMany({
        where: { buyerName: originalName, buyerPhone: originalPhone },
        data: { buyerName: 'Deleted Account', buyerPhone: '' },
      }),
      prisma.wantedRequest.updateMany({
        where: { requesterName: originalName, requesterPhone: originalPhone },
        data: { requesterName: 'Deleted Account', requesterDepartment: '', requesterPhone: '' },
      }),
      prisma.chatThread.updateMany({
        where: { buyerName: originalName, buyerPhone: originalPhone },
        data: { buyerName: 'Deleted Account', buyerPhone: '' },
      }),
      prisma.chatThread.updateMany({
        where: { sellerName: originalName, sellerPhone: originalPhone },
        data: { sellerName: 'Deleted Account', sellerPhone: '' },
      }),
      prisma.user.update({
        where: { id: req.user!.id },
        data: {
          name: 'Deleted Account',
          email: deletedEmail,
          password,
          phoneNumber: '',
          defaultHall: null,
          role: 'DELETED',
        },
      }),
    ]);

    res.status(200).json({
      status: 'success',
      message: 'Your account has been anonymized. Order records have been retained.',
    });
  } catch (error: any) {
    next(new AppError(error.message, 500));
  }
};
