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
    const { orderDetails, estimatedCost, deliveryFee, pickupLocation, deliveryLandmark, paymentMethod } = req.body;

    const landmark = deliveryLandmark && deliveryLandmark.trim().length > 0 
      ? deliveryLandmark.trim() 
      : 'Campus Main Gate 1';

    const order = await prisma.order.create({
      data: {
        userId: req.user!.id,
        orderDetails,
        estimatedCost: estimatedCost || 0,
        deliveryFee: deliveryFee || 350,
        pickupLocation: pickupLocation || 'Main Cafeteria',
        deliveryLandmark: landmark,
        paymentMethod: paymentMethod || 'paystack_escrow',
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
        runnerId: req.user!.id,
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

    const validStatuses = ['PENDING', 'ACCEPTED', 'IN_TRANSIT', 'DELIVERED', 'COMPLETED', 'CANCELLED'];
    if (!validStatuses.includes(status)) {
      return next(new AppError('Invalid status value', 400));
    }

    const order = await prisma.order.findUnique({ where: { id } });

    if (!order) {
      return next(new AppError('No order found with that ID', 404));
    }

    // Admins can update any order. Runners can only update orders they accepted.
    if (req.user!.role === 'RUNNER' && order.runnerId !== req.user!.id) {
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
      where: { userId: req.user!.id },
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

// ==========================================
// Escrow & Anti-Scam OTP Handover System
// ==========================================

export const initializeEscrow = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const { email } = req.body;

    const order = await prisma.order.findUnique({ where: { id } });
    if (!order) {
      return next(new AppError('No order found with that ID', 404));
    }

    // Generate random 4-digit code if not yet generated
    const pickupOtp = order.pickupOtp || Math.floor(1000 + Math.random() * 9000).toString();
    const paystackRef = order.paystackRef || `ps_escrow_${Date.now()}`;

    const updatedOrder = await prisma.order.update({
      where: { id },
      data: {
        escrowStatus: 'HELD_IN_ESCROW',
        pickupOtp,
        paystackRef,
        paidAt: order.paidAt || new Date(),
      },
    });

    res.status(200).json({
      status: 'success',
      message: 'Escrow payment locked safely. Share OTP with runner upon handover.',
      data: {
        pickupOtp,
        escrowStatus: updatedOrder.escrowStatus,
        paystackRef,
        order: updatedOrder,
      },
    });
  } catch (error: any) {
    next(new AppError(error.message, 500));
  }
};

export const verifyEscrowOtp = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const { otp } = req.body;

    if (!otp) {
      return next(new AppError('Please provide the 4-digit pickup code', 400));
    }

    const order = await prisma.order.findUnique({ where: { id } });
    if (!order) {
      return next(new AppError('No order found with that ID', 404));
    }

    if (order.escrowStatus === 'DISBURSED') {
      return res.status(200).json({
        status: 'success',
        message: 'Escrow already verified and funds disbursed!',
        data: { order },
      });
    }

    if (!order.pickupOtp || order.pickupOtp.trim() !== otp.toString().trim()) {
      return next(
        new AppError('Invalid handover code. Please ask the student for the code on their tracking screen.', 400)
      );
    }

    const updatedOrder = await prisma.order.update({
      where: { id },
      data: {
        escrowStatus: 'DISBURSED',
        status: 'DELIVERED',
        disbursedAt: new Date(),
      },
    });

    res.status(200).json({
      status: 'success',
      message: 'OTP verified! Escrow funds disbursed to runner wallet.',
      data: {
        order: updatedOrder,
      },
    });
  } catch (error: any) {
    next(new AppError(error.message, 500));
  }
};

export const getEscrowStatus = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const order = await prisma.order.findUnique({
      where: { id },
      select: {
        id: true,
        escrowStatus: true,
        pickupOtp: true,
        paystackRef: true,
        paidAt: true,
        disbursedAt: true,
        status: true,
      },
    });

    if (!order) {
      return next(new AppError('No order found with that ID', 404));
    }

    res.status(200).json({
      status: 'success',
      data: order,
    });
  } catch (error: any) {
    next(new AppError(error.message, 500));
  }
};

