const mongoose = require('mongoose')

const LogSchema = new mongoose.Schema({
  // map out every field we want _id will be auto
  text: {
    type: String,
    trim: true, // whitespace
    required: [true, 'Log text is required']
  },
  priority: {
    type: String,
    default: 'low',
    enum: ['low', 'moderate', 'high'],
    required: [true, 'Priority is required']
  },
  user: {
    type: String,
    trim: true,
    required: [true, 'User name is required']
  },
  created: {
    type: Date,
    default: Date.now, // will auto place date
  },
})

module.exports = mongoose.model('log', LogSchema)