const express = require('express');
const router = express.Router();
const { auth, authorize } = require('../middleware/auth');
const { getProperties, getProperty, createProperty, updateProperty, deleteProperty, getMyProperties, upload } = require('../controllers/propertyController');

router.get('/', getProperties);
router.get('/my', auth, getMyProperties);
router.get('/:id', getProperty);
router.post('/', auth, upload.array('images'), createProperty);
router.put('/:id', auth, upload.array('images'), updateProperty);
router.delete('/:id', auth, deleteProperty);

module.exports = router;