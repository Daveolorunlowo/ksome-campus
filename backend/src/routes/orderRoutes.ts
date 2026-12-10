import express from 'express';
import { protect, restrictTo } from '../middlewares/authMiddleware';
import {
  createOrder,
  getAvailableOrders,
  acceptOrder,
  updateOrderStatus,
  getStudentHistory,
  getOrderById,
  initializeEscrow,
  verifyEscrowOtp,
  getEscrowStatus,
} from '../controllers/orderController';

const router = express.Router();

// Apply protect middleware to all routes in this router
router.use(protect);

router.post('/create', createOrder);
router.get('/student-history', getStudentHistory);
router.get('/history', getStudentHistory);

// Restricted to RUNNER and ADMIN
router.get('/available', restrictTo('RUNNER', 'ADMIN'), getAvailableOrders);

// Escrow & Handover OTP endpoints
router.post('/:id/escrow/init', initializeEscrow);
router.post('/:id/escrow/verify-otp', verifyEscrowOtp);
router.get('/:id/escrow', getEscrowStatus);

// Restricted to RUNNER and ADMIN (supporting both PUT and PATCH for client compatibility)
router.put('/:id/accept', restrictTo('RUNNER', 'ADMIN'), acceptOrder);
router.patch('/:id/accept', restrictTo('RUNNER', 'ADMIN'), acceptOrder);

router.put('/:id/status', restrictTo('RUNNER', 'ADMIN'), updateOrderStatus);
router.patch('/:id/status', restrictTo('RUNNER', 'ADMIN'), updateOrderStatus);

router.get('/:id', getOrderById);

export default router;
