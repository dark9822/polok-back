const mongoose = require('mongoose');

const dataEntrySchema = new mongoose.Schema({
  date: {
    type: Date,
    required: true
  },
  data: {
    type: String,
    required: true
  },
  reg: {
    type: Number,
    required: true
  },
  cold_key: {
    type: String,
    required: true
  },
  hot_key: {
    type: String,
    required: true
  },
  uid: {
    type: Number,
    required: true
  },
  number: {
    type: Number,
    required: true
  },
  status: {
    type: String,
    enum: ['active', 'inactive'],
    default: 'active'
  },
  paid: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('DataEntry', dataEntrySchema);

