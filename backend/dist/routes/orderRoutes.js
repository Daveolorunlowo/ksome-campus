"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const authMiddleware_1 = require("../middlewares/authMiddleware");
const orderController_1 = require("../controllers/orderController");
const router = express_1.default.Router();
// Apply protect middleware to all routes in this router
router.use(authMiddleware_1.protect);
router.post('/create', orderController_1.createOrder);
router.get('/student-history', orderController_1.getStudentHistory);
router.get('/history', orderController_1.getStudentHistory);
// Restricted to RUNNER and ADMIN
router.get('/available', (0, authMiddleware_1.restrictTo)('RUNNER', 'ADMIN'), orderController_1.getAvailableOrders);
// Escrow & Handover OTP endpoints
router.post('/:id/escrow/init', orderController_1.initializeEscrow);
router.post('/:id/escrow/verify-otp', orderController_1.verifyEscrowOtp);
router.get('/:id/escrow', orderController_1.getEscrowStatus);
// Restricted to RUNNER and ADMIN (supporting both PUT and PATCH for client compatibility)
router.put('/:id/accept', (0, authMiddleware_1.restrictTo)('RUNNER', 'ADMIN'), orderController_1.acceptOrder);
router.patch('/:id/accept', (0, authMiddleware_1.restrictTo)('RUNNER', 'ADMIN'), orderController_1.acceptOrder);
router.put('/:id/status', (0, authMiddleware_1.restrictTo)('RUNNER', 'ADMIN'), orderController_1.updateOrderStatus);
router.patch('/:id/status', (0, authMiddleware_1.restrictTo)('RUNNER', 'ADMIN'), orderController_1.updateOrderStatus);
router.get('/:id', orderController_1.getOrderById);
exports.default = router;
