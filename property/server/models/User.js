const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, sparse: true, unique: true },
  password: { type: String }, // Made optional for email-only login
  phone: { type: String, sparse: true, unique: true },
  avatar: { type: String },
  role: { type: String, enum: ['admin', 'seller', 'buyer', 'user'], default: 'buyer' },
  isVerified: { type: Boolean, default: false },
  verificationToken: { type: String },
  resetPasswordToken: { type: String },
  resetPasswordExpires: { type: Date },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', userSchema);