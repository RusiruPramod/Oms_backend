import express from 'express';
import { createOrder, getOrders, getOrderById, updateOrderStatus } from '../controllers/orderController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.route('/').get(protect, getOrders).post(createOrder);
router.route('/:id').get(protect, getOrderById).put(protect, updateOrderStatus);

export default router;
