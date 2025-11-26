import db from '../config/db.js';
import bcrypt from 'bcryptjs';

const seed = async () => {
  try {
    // Create admin user
    const password = await bcrypt.hash('admin123', 10);
    db.query('INSERT INTO users (fullName, email, password, role) VALUES (?, ?, ?, ?)',
      ['Admin User', 'admin@example.com', password, 'admin'], (err) => {
        if (err) throw err;
        console.log('Admin user seeded');
      }
    );

    // Seed products
    const products = [
      ['Product A', 'Description A', 100, 'product-a.jpg'],
      ['Product B', 'Description B', 200, 'product-b.jpg'],
    ];
    products.forEach(p => {
      db.query('INSERT INTO products (name, description, price, image) VALUES (?, ?, ?, ?)', p, (err) => {
        if (err) throw err;
      });
    });
    console.log('Products seeded');
  } catch (err) {
    console.error(err);
  }
};

seed();
