const connectDB = require('../config/db');
const User = require('../models/User');
const Profile = require('../models/Profile');
const { hashPassword } = require('../utils/auth');

async function seedAdmin() {
  const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
  if (!ADMIN_NAME || !ADMIN_EMAIL || !ADMIN_PASSWORD) throw new Error('Configura ADMIN_NAME, ADMIN_EMAIL y ADMIN_PASSWORD en .env.');
  if (ADMIN_PASSWORD.length < 12 || ADMIN_PASSWORD.length > 128) throw new Error('ADMIN_PASSWORD debe tener entre 12 y 128 caracteres.');
  await connectDB();
  const email = ADMIN_EMAIL.trim().toLowerCase();
  let admin = await User.findOne({ email });
  if (admin) {
    if (admin.role !== 'ADMIN') throw new Error('Ya existe una cuenta con ese correo que no es administradora; no se modificó.');
    console.log(`El administrador ${email} ya existe; no se modificó.`);
  } else {
    admin = await User.create({ name: ADMIN_NAME.trim(), email, passwordHash: await hashPassword(ADMIN_PASSWORD), role: 'ADMIN' });
    console.log(`Administrador ${email} creado.`);
  }
  await Profile.updateOne({ user: admin._id }, { $setOnInsert: { user: admin._id } }, { upsert: true });
  await require('mongoose').disconnect();
}

seedAdmin().catch(async (error) => {
  console.error('Error al crear administrador:', error.message);
  try { await require('mongoose').disconnect(); } catch (_ignored) {}
  process.exit(1);
});
