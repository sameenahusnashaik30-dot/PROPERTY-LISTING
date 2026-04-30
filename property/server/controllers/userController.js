const User = require('../models/User');
const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage });

const getUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.send(users);
  } catch (e) {
    res.status(500).send(e);
  }
};

const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    res.send(user);
  } catch (e) {
    res.status(500).send(e);
  }
};

const updateProfile = async (req, res) => {
  try {
    const updates = Object.keys(req.body);
    const allowedUpdates = ['name', 'phone'];
    const isValidOperation = updates.every(update => allowedUpdates.includes(update));
    if (!isValidOperation) {
      return res.status(400).send({ error: 'Invalid updates' });
    }
    const user = await User.findById(req.user._id);
    updates.forEach(update => user[update] = req.body[update]);
    if (req.file) user.avatar = req.file.path;
    await user.save();
    res.send(user);
  } catch (e) {
    res.status(400).send(e);
  }
};

module.exports = { getUsers, getProfile, updateProfile, upload };