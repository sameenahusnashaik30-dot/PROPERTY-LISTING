const express = require('express');
const router = express.Router();
const { auth } = require('../middleware/auth');
const { placeBid, getBidsForProperty, acceptBid, rejectBid, getMyBids } = require('../controllers/bidController');

router.post('/', auth, placeBid);
router.get('/my', auth, getMyBids);
router.get('/:propertyId', auth, getBidsForProperty);
router.put('/:bidId/accept', auth, acceptBid);
router.put('/:bidId/reject', auth, rejectBid);

module.exports = router;