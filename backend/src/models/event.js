const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema({
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
    index: true,
  },
  name: {
    type: String,
    required: true
    },
  location: {
      type: String,
      required: true
    },
  description: {
      type: String,
      required: true
  },
  date: {
      type: Date,
      required: true
    },
});

module.exports = mongoose.model("Event", eventSchema);
