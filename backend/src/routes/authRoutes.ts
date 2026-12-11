import express from 'express';
import { register, login, getMe, updateMe, changePassword, deleteMe } from '../controllers/authController';
import { protect } from '../middlewares/authMiddleware';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.get('/me', protect, getMe);
router.patch('/me', protect, updateMe);
router.patch('/me/password', protect, changePassword);
router.delete('/me', protect, deleteMe);

export default router;
