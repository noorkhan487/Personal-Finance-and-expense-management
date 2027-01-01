const mongoose = require('mongoose');

const budgetSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    category: {
      type: String,
      required: true,
      trim: true,
    },
    amount: {
      type: Number,
      required: true,
      min: 0,
    },
    month: {
      type: String, // Jaise "January" ya "01"
      required: true,
      trim: true,
    },
    year: {
      type: Number, // Jaise 2026
      required: true,
    },
  },
  { timestamps: true }
);

// Ek user ka ek mahine aur saal mein ek category ke liye sirf ek budget ho
budgetSchema.index({ userId: 1, category: 1, month: 1, year: 1 }, { unique: true });

module.exports = mongoose.model('Budget', budgetSchema);