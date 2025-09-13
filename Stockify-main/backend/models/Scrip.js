const mongoose = require("mongoose");

const ScripModel = new mongoose.Schema(
  {
    scriptName: {
      type: String,
      required: true,
    },
    lastPrice: {
      type: Number,
    },
    percentageChange: {
      type: Number,
    },
    changeInPrice: {
      type: Number,
    },
    symbol: {
      type: String,
    },
    low: {
      type: Number,
    },
    high: {
      type: Number,
    },
    open: {
      type: Number,
    },
    close: {
      type: Number,
    },
    scriptToken: {
      type: String, // Change this to String if you use a string token like "reliance_token"
      required: true,
    },
    exchange: {
      type: String,
      required: true,
    },
    segment: {
      type: String,
      required: true,
    },
    scriptType: {
      type: String,
      required: true,
    },
    scriptKey: {
      type: String,
      required: true,
      unique: true,
    },
    last_update_price: {
      type: Number, // Change to Number if it's a numerical value
    },
    cmd: {
      type: Object,
    },
    spread: {
      type: Number, // Change to Number if it's a numerical value
    },
    ask: {
      type: Number, // Change to Number if it's a numerical value
    },
    bid: {
      type: Number, // Change to Number if it's a numerical value
    },
    volume: {
      type: Number,
    },
    shortName: {
      type: String,
    },
    description: {
      type: String,
    },
    originalName: {
      type: String,
    },
    tt: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Scrip", ScripModel);
