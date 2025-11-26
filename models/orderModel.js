import db from '../config/db.js';

const Order = {
  create: (data) => new Promise((resolve, reject) => {
    const sql = 'INSERT INTO orders (fullName, address, mobile, product, quantity, status) VALUES (?, ?, ?, ?, ?, ?)';
    db.query(sql, [data.fullName, data.address, data.mobile, data.product, data.quantity, 'pending'], (err, result) => {
      if (err) return reject(err);
      resolve({ id: result.insertId, ...data, status: 'pending' });
    });
  }),
  getAll: () => new Promise((resolve, reject) => {
    db.query('SELECT * FROM orders', (err, results) => err ? reject(err) : resolve(results));
  }),
  findById: (id) => new Promise((resolve, reject) => {
    db.query('SELECT * FROM orders WHERE id = ?', [id], (err, results) => err ? reject(err) : resolve(results[0]));
  }),
  updateStatus: (id, status) => new Promise((resolve, reject) => {
    db.query('UPDATE orders SET status = ? WHERE id = ?', [status, id], (err) => {
      if (err) return reject(err);
      resolve({ id, status });
    });
  }),
};

export default Order;
