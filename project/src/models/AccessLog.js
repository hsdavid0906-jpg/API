const mongoose = require('mongoose');

const accessLogSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null, index: true },
  action: { type: String, required: true, enum: ['REGISTER', 'LOGIN'], index: true },
  ip: { type: String, maxlength: 64, default: '' },
  userAgent: { type: String, maxlength: 500, default: '' },
}, { timestamps: true });
accessLogSchema.index({ createdAt: 1 }, { expireAfterSeconds: 7776000 });

module.exports = mongoose.models.AccessLog || mongoose.model('AccessLog', accessLogSchema);
