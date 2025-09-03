const mongoose = require('mongoose');

const flashcardSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  cards: [{
    front: {
      type: String,
      required: true,
    },
    back: {
      type: String,
      required: true,
    },
    nextReview: {
      type: Date,
      default: Date.now,
    },
    interval: {
      type: Number,
      default: 1,
    },
    ease: {
      type: Number,
      default: 2.5,
    },
  }],
}, { timestamps: true });

module.exports = mongoose.model('Flashcard', flashcardSchema);