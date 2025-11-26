import jwt from 'jsonwebtoken';
import { JWT_SECRET } from '../utils/constants.js';

export const protect = (req, res, next) => {
  let token = req.headers.authorization;
  if (!token) return res.status(401).json({ message: 'No token, authorization denied' });

  if (token.startsWith('Bearer ')) token = token.slice(7, token.length);

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ message: 'Token is not valid' });
  }
};
