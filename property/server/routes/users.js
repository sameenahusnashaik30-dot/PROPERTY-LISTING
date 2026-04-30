const express = require('express');
const router = express.Router();
const { auth, authorize } = require('../middleware/auth');
const { getUsers, getProfile, updateProfile, upload } = require('../controllers/userController');

router.get('/', auth, authorize('admin'), getUsers);
router.get('/profile', auth, getProfile);
router.put('/profile', auth, upload.single('avatar'), updateProfile);

module.exports = router;