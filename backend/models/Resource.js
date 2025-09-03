const mongoose = require('mongoose');

const resourceSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  type: {
    type: String,
    enum: ['pdf', 'link', 'document'],
    required: true,
  },
  filePath: String, // for uploaded files
  url: String, // for links
  description: String,
}, { timestamps: true });

module.exports = mongoose.model('Resource', resourceSchema);