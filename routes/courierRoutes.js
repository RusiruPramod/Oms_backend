import express from 'express';
import { getCourierOrders, updateCourierStatus } from '../controllers/courierController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.route('/').get(protect, getCourierOrders);
router.route('/:id').put(protect, updateCourierStatus);

export default router;
