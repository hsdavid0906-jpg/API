import mongoose from 'mongoose';

const accessLogSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null, index: true },
  action: { type: String, required: true, trim: true, maxlength: 100 },
  ip: { type: String, trim: true, maxlength: 100 },
  userAgent: { type: String, trim: true, maxlength: 500 },
}, { timestamps: true });

export const AccessLog = mongoose.model('AccessLog', accessLogSchema);
