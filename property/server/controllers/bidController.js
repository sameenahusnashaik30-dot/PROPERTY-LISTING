const Bid = require('../models/Bid');
const Property = require('../models/Property');
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

const placeBid = async (req, res) => {
  try {
    const { propertyId, amount } = req.body;
    const property = await Property.findById(propertyId);
    if (!property || property.status !== 'available') {
      return res.status(400).send({ error: 'Property not available' });
    }
    const bid = new Bid({
      user: req.user._id,
      property: propertyId,
      amount
    });
    await bid.save();
    res.status(201).send(bid);
  } catch (e) {
    res.status(400).send(e);
  }
};

const getBidsForProperty = async (req, res) => {
  try {
    const property = await Property.findById(req.params.propertyId);
    if (property.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).send({ error: 'Access denied' });
    }
    const bids = await Bid.find({ property: req.params.propertyId }).populate('user', 'name email').sort({ amount: -1 });
    res.send(bids);
  } catch (e) {
    res.status(500).send(e);
  }
};

const acceptBid = async (req, res) => {
  try {
    const bid = await Bid.findById(req.params.bidId).populate('property user');
    if (!bid || bid.property.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).send({ error: 'Access denied' });
    }
    bid.status = 'accepted';
    await bid.save();
    bid.property.status = 'sold';
    await bid.property.save();

    // Reject other bids
    await Bid.updateMany({ property: bid.property._id, _id: { $ne: bid._id } }, { status: 'rejected' });

    // Send email
    await transporter.sendMail({
      to: bid.user.email,
      subject: 'Bid Accepted',
      html: `<p>Your bid of $${bid.amount} for ${bid.property.title} has been accepted.</p>`
    });

    res.send(bid);
  } catch (e) {
    res.status(400).send(e);
  }
};

const rejectBid = async (req, res) => {
  try {
    const bid = await Bid.findById(req.params.bidId).populate('property user');
    if (!bid || bid.property.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).send({ error: 'Access denied' });
    }
    bid.status = 'rejected';
    await bid.save();

    // Send email
    await transporter.sendMail({
      to: bid.user.email,
      subject: 'Bid Rejected',
      html: `<p>Your bid of $${bid.amount} for ${bid.property.title} has been rejected.</p>`
    });

    res.send(bid);
  } catch (e) {
    res.status(400).send(e);
  }
};

const getMyBids = async (req, res) => {
  try {
    const bids = await Bid.find({ user: req.user._id }).populate('property', 'title price');
    res.send(bids);
  } catch (e) {
    res.status(500).send(e);
  }
};

module.exports = { placeBid, getBidsForProperty, acceptBid, rejectBid, getMyBids };