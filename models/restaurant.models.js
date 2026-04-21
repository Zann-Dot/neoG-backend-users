const mongoose = require("mongoose");
const restaurantSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    location: {
      type: String,
      required: true,
    },
    reviews: [String],

    cuisine: [
      {
        type: String,
        enum: [
          "American",
          "Italian",
          "Chinese",
          "Indian",
          "Japanese",
          "Mexican",
          "Thai",
          "French",
          "Mediterranean",
          "Greek",
          "Spanish",
          "Other",
        ],
      },
    ],
    phoneNumber: {
      type: String,
      required: true,
    },

    menuUrl: {
      type: String,
      required: true,
    },

    priceRange: {
      type: String,
      enum: ["$ (0-10)", "$$ (11-30)", "$$$ (31-60)", "$$$$ (61+)", "Other"],
    },

    rating: {
      type: Number,
      min: 0,
      max: 5,
      default: 0,
    },

    website: String,
    openHours: String,
    reservationsNeeded: { type: Boolean, default: false },
    isDeliveryAvailable: { type: Boolean, default: false },
    photos: [String],
  },
  { timestamps: true },
);
const Restaurant = mongoose.model("Restaurant", restaurantSchema);
module.exports = Restaurant;
