const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Service name is required'],
    unique: true,
    enum: ['Kiloan', 'Satuan', 'VIP', 'Karpet', 'Setrika Saja', 'Ekspres']
  },
  description: {
    type: String,
    required: [true, 'Service description is required']
  },
  price: {
    type: Number,
    required: [true, 'Service price is required'],
    min: [0, 'Price cannot be negative']
  },
  unit: {
    type: String,
    required: [true, 'Price unit is required'],
    enum: ['kg', 'item', 'm²']
  },
  duration: {
    type: String,
    required: [true, 'Service duration is required']
  },
  features: [{
    type: String
  }],
  isActive: {
    type: Boolean,
    default: true
  },
  image: {
    type: String,
    default: ''
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Service', serviceSchema); 