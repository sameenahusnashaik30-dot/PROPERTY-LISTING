const Property = require('../models/Property');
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

const getProperties = async (req, res) => {
  try {
    const { search, type, minPrice, maxPrice, location, page = 1, limit = 10 } = req.query;
    let query = {};

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }
    if (type) query.type = type;
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }
    if (location) query.location = { $regex: location, $options: 'i' };

    const properties = await Property.find(query)
      .populate('createdBy', 'name email phone')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const total = await Property.countDocuments(query);

    res.send({ properties, totalPages: Math.ceil(total / limit), currentPage: page });
  } catch (e) {
    res.status(500).send(e);
  }
};

const getProperty = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id).populate('createdBy', '_id name email phone');
    if (!property) {
      return res.status(404).send();
    }
    res.send(property);
  } catch (e) {
    res.status(500).send(e);
  }
};

const parseAmenities = (amenities) => {
  if (!amenities) return [];
  if (Array.isArray(amenities)) return amenities.map((item) => item.trim()).filter(Boolean);
  return amenities.split(',').map((item) => item.trim()).filter(Boolean);
};

const createProperty = async (req, res) => {
  try {
    const property = new Property({
      title: req.body.title,
      description: req.body.description,
      price: Number(req.body.price),
      location: req.body.location,
      latitude: req.body.latitude ? Number(req.body.latitude) : undefined,
      longitude: req.body.longitude ? Number(req.body.longitude) : undefined,
      type: req.body.type,
      status: req.body.status || 'available',
      bedrooms: req.body.bedrooms ? Number(req.body.bedrooms) : undefined,
      bathrooms: req.body.bathrooms ? Number(req.body.bathrooms) : undefined,
      area: req.body.area ? Number(req.body.area) : undefined,
      yearBuilt: req.body.yearBuilt ? Number(req.body.yearBuilt) : undefined,
      amenities: parseAmenities(req.body.amenities),
      createdBy: req.user._id,
      images: req.files ? req.files.map((file) => file.path) : []
    });
    await property.save();
    res.status(201).send(property);
  } catch (e) {
    res.status(400).send(e);
  }
};

const updateProperty = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) return res.status(404).send({ error: 'Property not found' });
    if (req.user.role !== 'admin' && property.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).send({ error: 'Access denied' });
    }

    if (req.body.deleteImages) {
      const deleteImages = Array.isArray(req.body.deleteImages)
        ? req.body.deleteImages
        : [req.body.deleteImages];
      property.images = property.images.filter((img) => !deleteImages.includes(img));
    }

    if (req.files && req.files.length > 0) {
      property.images.push(...req.files.map((file) => file.path));
    }

    if (req.body.imageOrder) {
      const order = Array.isArray(req.body.imageOrder)
        ? req.body.imageOrder
        : Object.values(req.body.imageOrder || {});
      const validImages = order.filter((img) => property.images.includes(img));
      const newImages = property.images.filter((img) => !validImages.includes(img));
      property.images = [...validImages, ...newImages];
    }

    if (req.body.title !== undefined) property.title = req.body.title;
    if (req.body.description !== undefined) property.description = req.body.description;
    if (req.body.price !== undefined) property.price = Number(req.body.price);
    if (req.body.location !== undefined) property.location = req.body.location;
    if (req.body.latitude !== undefined) property.latitude = Number(req.body.latitude);
    if (req.body.longitude !== undefined) property.longitude = Number(req.body.longitude);
    if (req.body.type !== undefined) property.type = req.body.type;
    if (req.body.status !== undefined) property.status = req.body.status;
    if (req.body.bedrooms !== undefined) property.bedrooms = Number(req.body.bedrooms);
    if (req.body.bathrooms !== undefined) property.bathrooms = Number(req.body.bathrooms);
    if (req.body.area !== undefined) property.area = Number(req.body.area);
    if (req.body.yearBuilt !== undefined) property.yearBuilt = Number(req.body.yearBuilt);
    if (req.body.amenities !== undefined) property.amenities = parseAmenities(req.body.amenities);

    property.updatedAt = Date.now();
    await property.save();
    res.send(property);
  } catch (e) {
    res.status(400).send(e);
  }
};

const deleteProperty = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) {
      return res.status(404).send({ error: 'Property not found' });
    }
    if (req.user.role !== 'admin' && property.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).send({ error: 'Access denied' });
    }
    await Property.findByIdAndDelete(req.params.id);
    res.send(property);
  } catch (e) {
    res.status(500).send(e);
  }
};

const getMyProperties = async (req, res) => {
  try {
    const properties = await Property.find({ createdBy: req.user._id });
    res.send(properties);
  } catch (e) {
    res.status(500).send(e);
  }
};

module.exports = { getProperties, getProperty, createProperty, updateProperty, deleteProperty, getMyProperties, upload };