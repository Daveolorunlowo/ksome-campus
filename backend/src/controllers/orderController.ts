import { Request, Response, NextFunction } from 'express';
import prisma from '../utils/prismaClient';
import { AppError } from '../utils/appError';
import { BOWEN_LOCATIONS } from '../utils/locations';

export const createOrder = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { orderDetails, estimatedCost, deliveryFee, pickupLocation, deliveryLandmark } = req.body;

    if (!BOWEN_LOCATIONS.includes(deliveryLandmark)) {
      return next(new AppError('Invalid delivery landmark provided', 400));
    }

    const order = await prisma.order.create({
      data: {
        userId: req.user.id,
        orderDetails,
        estimatedCost,
        deliveryFee,
        pickupLocation,
        deliveryLandmark,
        status: 'PENDING',
      },
    });

    res.status(201).json({
      status: 'success',
      data: {
        order,
      },
    });
  } catch (error: any) {
    next(new AppError(error.message, 500));
  }
};

export const getAvailableOrders = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const orders = await prisma.order.findMany({
      where: { status: 'PENDING' },
      include: {
        user: {
          select: { name: true, phoneNumber: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    res.status(200).json({
      status: 'success',
      results: orders.length,
      data: {
        orders,
      },
    });
  } catch (error: any) {
    next(new AppError(error.message, 500));
  }
};

export const getOrderById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const order = await prisma.order.findUnique({
      where: { id: req.params.id },
      include: {
        runner: { select: { name: true, phoneNumber: true } },
      }
    });
    
    if (!order) return next(new AppError('No order found', 404));

    res.status(200).json({
      status: 'success',
      data: { order },
    });
  } catch (error: any) {
    next(new AppError(error.message, 500));
  }
};

export const acceptOrder = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;

    const order = await prisma.order.findUnique({ where: { id } });

    if (!order) {
      return next(new AppError('No order found with that ID', 404));
    }

    if (order.status !== 'PENDING') {
      return next(new AppError('This order has already been accepted or is no longer pending', 400));
    }

    const updatedOrder = await prisma.order.update({
      where: { id },
      data: {
        status: 'ACCEPTED',
        runnerId: req.user.id,
      },
    });

    res.status(200).json({
      status: 'success',
      data: {
        order: updatedOrder,
      },
    });
  } catch (error: any) {
    next(new AppError(error.message, 500));
  }
};

export const updateOrderStatus = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const validStatuses = ['PENDING', 'ACCEPTED', 'IN_TRANSIT', 'COMPLETED', 'CANCELLED'];
    if (!validStatuses.includes(status)) {
      return next(new AppError('Invalid status value', 400));
    }

    const order = await prisma.order.findUnique({ where: { id } });

    if (!order) {
      return next(new AppError('No order found with that ID', 404));
    }

    // Admins can update any order. Runners can only update orders they accepted.
    if (req.user.role === 'RUNNER' && order.runnerId !== req.user.id) {
       return next(new AppError('You can only update orders you have accepted', 403));
    }

    const updatedOrder = await prisma.order.update({
      where: { id },
      data: { status },
    });

    res.status(200).json({
      status: 'success',
      data: {
        order: updatedOrder,
      },
    });
  } catch (error: any) {
    next(new AppError(error.message, 500));
  }
};

export const getStudentHistory = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const orders = await prisma.order.findMany({
      where: { userId: req.user.id },
      orderBy: { createdAt: 'desc' },
      include: {
        runner: {
          select: { name: true, phoneNumber: true },
        },
      },
    });

    res.status(200).json({
      status: 'success',
      results: orders.length,
      data: {
        orders,
      },
    });
  } catch (error: any) {
    next(new AppError(error.message, 500));
  }
};
