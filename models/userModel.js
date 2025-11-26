import db from '../config/db.js';

const User = {
  create: ({ fullName, email, password, role }) => {
    return new Promise((resolve, reject) => {
      const sql = 'INSERT INTO users (fullName, email, password, role) VALUES (?, ?, ?, ?)';
      db.query(sql, [fullName, email, password, role], (err, result) => {
        if (err) return reject(err);
        resolve({ id: result.insertId, fullName, email, role });
      });
    });
  },
  findByEmail: (email) => {
    return new Promise((resolve, reject) => {
      const sql = 'SELECT * FROM users WHERE email = ?';
      db.query(sql, [email], (err, results) => {
        if (err) return reject(err);
        resolve(results[0]);
      });
    });
  },
};

export default User;
