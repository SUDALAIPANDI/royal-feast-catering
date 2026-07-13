const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  custName: {
    type: String,
    required: true
  },

  custPhone: {
    type: String,
    required: true
  },

  custEmail: {
    type: String,
    required: true
  },

  functionType: {
    type: String,
    required: true
  },

  mealType: {
    type: String,
    required: true
  },

  guestCount: {
    type: Number,
    required: true
  },

  pricePerPerson: {
    type: Number,
    required: true
  },

  totalAmount: {
    type: Number,
    required: true
  },

  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Booking", bookingSchema);