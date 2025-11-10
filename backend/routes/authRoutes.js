import express from 'express';
import { register, login, getUserProfile, getLeaders } from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.get('/profile', protect, getUserProfile);
router.get('/leaders', getLeaders);

export default router;