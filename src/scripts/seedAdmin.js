import { connectDatabase } from '../config/db.js';
import { env } from '../config/env.js';
import { User } from '../models/User.js';
import { hashPassword } from '../utils/auth.js';

const name = process.env.ADMIN_NAME?.trim();
const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
const password = process.env.ADMIN_PASSWORD;
if (!name || !email || !password) throw new Error('Configura ADMIN_NAME, ADMIN_EMAIL y ADMIN_PASSWORD en .env antes de ejecutar seed:admin.');
if (password.length < 12 || password.length > 128) throw new Error('ADMIN_PASSWORD debe tener entre 12 y 128 caracteres.');

try {
  await connectDatabase();
  const existing = await User.findOne({ email });
  if (existing) {
    existing.role = 'ADMIN';
    existing.name = name;
    existing.passwordHash = await hashPassword(password);
    await existing.save();
    console.info(`El usuario ${email} ha sido actualizado como administrador.`);
  } else {
    await User.create({ name, email, passwordHash: await hashPassword(password), role: 'ADMIN' });
    console.info(`Administrador ${email} creado.`);
  }
} finally {
  const mongoose = await import('mongoose');
  await mongoose.default.disconnect();
}
