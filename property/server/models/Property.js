const mongoose = require('mongoose');

const propertySchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  location: { type: String, required: true },
  latitude: { type: Number },
  longitude: { type: Number },
  images: [{ type: String }],
  type: { type: String, required: true, enum: ['house', 'apartment', 'condo', 'land', 'commercial'] },
  status: { type: String, enum: ['available', 'sold', 'rented'], default: 'available' },
  bedrooms: { type: Number },
  bathrooms: { type: Number },
  area: { type: Number }, // in sq ft
  amenities: [{ type: String }],
  yearBuilt: { type: Number },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Property', propertySchema);