import db from '../config/db.js';

const Inquiry = {
  create: (data) => new Promise((resolve, reject) => {
    const sql = 'INSERT INTO inquiries (fullName, email, message) VALUES (?, ?, ?)';
    db.query(sql, [data.fullName, data.email, data.message], (err, result) => {
      if (err) return reject(err);
      resolve({ id: result.insertId, ...data });
    });
  }),
  getAll: () => new Promise((resolve, reject) => {
    db.query('SELECT * FROM inquiries', (err, results) => err ? reject(err) : resolve(results));
  }),
};

export default Inquiry;
