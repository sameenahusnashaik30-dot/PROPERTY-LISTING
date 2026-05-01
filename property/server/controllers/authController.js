const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const nodemailer = require('nodemailer');
const User = require('../models/User');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

const register = async (req, res) => {
  try {
    const { name, email, phone, password, role } = req.body;

    if (!email && !phone) {
      return res.status(400).send({ error: 'Email or phone number is required' });
    }

    if (!password) {
      return res.status(400).send({ error: 'Password is required' });
    }

    const existingUser = await User.findOne({
      $or: [
        email ? { email } : null,
        phone ? { phone } : null
      ].filter(Boolean)
    });
    if (existingUser) {
      if (existingUser.email === email && existingUser.phone === phone) {
        return res.status(400).send({ error: 'This email and phone are already registered.' });
      }
      if (existingUser.email === email) {
        return res.status(400).send({ error: 'This email is already registered.' });
      }
      if (existingUser.phone === phone) {
        return res.status(400).send({ error: 'This phone number is already registered.' });
      }
      return res.status(400).send({ error: 'User already exists.' });
    }

    const hashedPassword = await bcrypt.hash(password, 8);
    const verificationToken = crypto.randomBytes(32).toString('hex');
    const user = new User({
      name,
      email: email || undefined,
      phone: phone || undefined,
      password: hashedPassword,
      role: role === 'seller' ? 'seller' : 'buyer',
      verificationToken,
      isVerified: false
    });
    await user.save();

    // Send verification email
    if (email) {
      const verificationUrl = `${process.env.FRONTEND_URL}/verify-email?token=${verificationToken}`;
      try {
        await transporter.sendMail({
          to: email,
          subject: 'Verify your email',
          html: `<p>Welcome! Click <a href="${verificationUrl}">here</a> to verify your email address.</p>
                 <p>This link will expire in 24 hours.</p>`
        });
      } catch (emailError) {
        console.error('Email sending failed:', emailError);
      }
    }

    res.status(201).send({ message: 'User registered successfully! Check your email for verification link.' });
  } catch (e) {
    if (e.code === 11000) {
      const duplicateKey = Object.keys(e.keyValue)[0];
      return res.status(400).send({ error: `${duplicateKey.charAt(0).toUpperCase() + duplicateKey.slice(1)} already registered.` });
    }
    res.status(400).send({ error: e.message });
  }
};

const verifyEmail = async (req, res) => {
  try {
    const { token } = req.query;
    const user = await User.findOne({ verificationToken: token });
    if (!user) return res.status(400).send({ error: 'Invalid token' });
    user.isVerified = true;
    user.verificationToken = undefined;
    await user.save();
    res.send({ message: 'Email verified' });
  } catch (e) {
    res.status(400).send(e);
  }
};

const login = async (req, res) => {
  try {
    const { email, phone, password } = req.body;

    if (!email && !phone) {
      return res.status(400).send({ error: 'Email or phone number is required' });
    }

    if (!password) {
      return res.status(400).send({ error: 'Password is required' });
    }

    let user;
    if (email) {
      user = await User.findOne({ email });
    } else if (phone) {
      user = await User.findOne({ phone });
    }

    if (!user) {
      return res.status(401).send({ error: 'User not found' });
    }

    if (!user.password) {
      return res.status(401).send({ error: 'Password login not available for this account' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).send({ error: 'Invalid password' });
    }

    const token = jwt.sign(
      { _id: user._id, name: user.name, email: user.email, phone: user.phone, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );
    res.send({ user, token });
  } catch (e) {
    res.status(400).send(e);
  }
};

const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(404).send({ error: 'User not found' });
    const resetToken = crypto.randomBytes(32).toString('hex');
    user.resetPasswordToken = resetToken;
    user.resetPasswordExpires = Date.now() + 3600000; // 1 hour
    await user.save();

    const resetUrl = `${process.env.FRONTEND_URL}/reset-password?token=${resetToken}`;
    await transporter.sendMail({
      to: email,
      subject: 'Reset your password',
      html: `<p>Click <a href="${resetUrl}">here</a> to reset your password.</p>`
    });

    res.send({ message: 'Password reset email sent' });
  } catch (e) {
    res.status(400).send(e);
  }
};

const resetPassword = async (req, res) => {
  try {
    const { token, password } = req.body;
    const user = await User.findOne({ resetPasswordToken: token, resetPasswordExpires: { $gt: Date.now() } });
    if (!user) return res.status(400).send({ error: 'Invalid or expired token' });
    user.password = await bcrypt.hash(password, 8);
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;
    await user.save();
    res.send({ message: 'Password reset successful' });
  } catch (e) {
    res.status(400).send(e);
  }
};

module.exports = { register, login, verifyEmail, forgotPassword, resetPassword };