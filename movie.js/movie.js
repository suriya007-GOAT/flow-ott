const mongoose = require("mongoose");

module.exports = mongoose.model("Movie", new mongoose.Schema({
  id: Number,
  t: String,
  d: String,
  i: String,
  v: String,
  cat: String
}));
