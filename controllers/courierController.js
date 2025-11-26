import Courier from '../models/courierModel.js';

// Get all courier orders
export const getCourierOrders = async (req, res) => {
  try {
    const orders = await Courier.getAll();
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update courier status
export const updateCourierStatus = async (req, res) => {
  try {
    const updated = await Courier.updateStatus(req.params.id, req.body.status);
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
