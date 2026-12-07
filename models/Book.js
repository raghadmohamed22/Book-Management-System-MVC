const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const bookSchema = new Schema(
{
    title: { type: String, required: true, trim: true },
    author: { type: String, required: true, trim: true },
    year: { type: Number, min: 1000, max: 2026 },
    price: { type: Number, required: true, min: 0 },
    category: { type: String, trim: true },
    description: { type: String, trim: true },
},
{ timestamps: true }
    );

const Book = mongoose.model("Book", bookSchema);

module.exports = Book;