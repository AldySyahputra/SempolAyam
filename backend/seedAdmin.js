// seedAdmin.js
import bcrypt from 'bcryptjs';
import db from './config/db.js';

const seedAdmin = async () => {
  const hash = await bcrypt.hash('admin123', 10);
  await db.query('INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)', ['Admin', 'admin@gmail.com', hash, 'admin']);
  console.log('✅ Admin user berhasil dibuat!');
  process.exit();
};

seedAdmin();
