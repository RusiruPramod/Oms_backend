import db from '../config/db.js';

const Product = {
  create: (data) => new Promise((resolve, reject) => {
    const sql = 'INSERT INTO products (name, description, price, image) VALUES (?, ?, ?, ?)';
    db.query(sql, [data.name, data.description, data.price, data.image], (err, result) => {
      if (err) return reject(err);
      resolve({ id: result.insertId, ...data });
    });
  }),
  getAll: () => new Promise((resolve, reject) => {
    db.query('SELECT * FROM products', (err, results) => err ? reject(err) : resolve(results));
  }),
  findById: (id) => new Promise((resolve, reject) => {
    db.query('SELECT * FROM products WHERE id = ?', [id], (err, results) => err ? reject(err) : resolve(results[0]));
  }),
  update: (id, data) => new Promise((resolve, reject) => {
    const sql = 'UPDATE products SET name=?, description=?, price=?, image=? WHERE id=?';
    db.query(sql, [data.name, data.description, data.price, data.image, id], (err) => err ? reject(err) : resolve({ id, ...data }));
  }),
  delete: (id) => new Promise((resolve, reject) => {
    db.query('DELETE FROM products WHERE id=?', [id], (err) => err ? reject(err) : resolve());
  }),
};

export default Product;
