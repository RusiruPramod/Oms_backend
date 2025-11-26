import express from 'express';
import { createInquiry, getInquiries } from '../controllers/inquiryController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.route('/').get(protect, getInquiries).post(createInquiry);

export default router;
