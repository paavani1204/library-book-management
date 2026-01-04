const mongoose = require("mongoose");

/*
  Book Schema
  Defines structure + validation rules
*/
const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  author: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true
  },
  publishedYear: {
    type: Number,
    required: true
  },
  availableCopies: {
    type: Number,
    required: true,
    min: [0, "Stock cannot be negative"]
  }
});

/*
  Book Model
  Collection name: books
*/
module.exports = mongoose.model("Book", bookSchema, "books");
