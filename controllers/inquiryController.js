import Inquiry from '../models/inquiryModel.js';

// Create inquiry
export const createInquiry = async (req, res) => {
  try {
    const inquiry = await Inquiry.create(req.body);
    res.status(201).json(inquiry);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get all inquiries
export const getInquiries = async (req, res) => {
  try {
    const inquiries = await Inquiry.getAll();
    res.json(inquiries);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
