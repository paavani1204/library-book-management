require("dotenv").config();
const connectDB = require("./config/db");
const Book = require("./models/Book");

connectDB();

module.exports = { Book };

