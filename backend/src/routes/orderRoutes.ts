import express from 'express';
import { protect, restrictTo } from '../middlewares/authMiddleware';
import {
  createOrder,
  getAvailableOrders,
  acceptOrder,
  updateOrderStatus,
  getStudentHistory,
  getOrderById,
} from '../controllers/orderController';

const router = express.Router();

// Apply protect middleware to all routes in this router
router.use(protect);

router.post('/create', createOrder);
router.get('/student-history', getStudentHistory);
router.get('/:id', getOrderById);

// Restricted to RUNNER and ADMIN
router.get('/available', restrictTo('RUNNER', 'ADMIN'), getAvailableOrders);

// Restricted to RUNNER
router.put('/:id/accept', restrictTo('RUNNER'), acceptOrder);

// Restricted to RUNNER and ADMIN
router.put('/:id/status', restrictTo('RUNNER', 'ADMIN'), updateOrderStatus);

export default router;
