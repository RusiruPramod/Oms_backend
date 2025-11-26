import db from '../config/db.js';

const Courier = {
  getAll: () => new Promise((resolve, reject) => {
    db.query('SELECT * FROM courier_orders', (err, results) => err ? reject(err) : resolve(results));
  }),
  updateStatus: (id, status) => new Promise((resolve, reject) => {
    db.query('UPDATE courier_orders SET status=? WHERE id=?', [status, id], (err) => err ? reject(err) : resolve({ id, status }));
  }),
};

export default Courier;
