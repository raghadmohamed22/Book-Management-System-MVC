    require("dotenv").config();
    const express = require("express");
    const mongoose = require("mongoose");
    const methodOverride = require("method-override");
    const Book = require("./models/Book");

    const app = express();
    const port = process.env.PORT || 3000;

    app.set("view engine", "ejs");
    app.use(express.urlencoded({ extended: true }));
    app.use(methodOverride("_method"));
    app.use(express.static("public"));

    const mongoURI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/booksLibraryDB";

    mongoose
    .connect(mongoURI)
    .then(() => {
        console.log("Connected to MongoDB");
        app.listen(port, () => {
        console.log(`http://localhost:${port}/`);
        });
    })
    .catch((err) => {
        console.log("Mongo Connect Error:", err);
    });

    const renderNotFound = (res, message = "This book was not found.") =>
    res.status(404).render("404", { message });

    app.param("id", (req, res, next, id) => {
    if (!mongoose.isValidObjectId(id)) {
        return renderNotFound(res, "Invalid book ID.");
    }
    next();
    });

    app.get("/", async (req, res) => {
    try {
        const books = await Book.find().sort({ _id: -1 });
        res.render("index", { books });
    } catch (err) {
        console.error("Error loading books:", err);
        res.status(500).send("Error viewing books");
    }
    });

    app.get("/books/add", (req, res) => {
    res.render("books/add");
    });

    app.post("/books/add", async (req, res) => {
    try {
        const newBook = new Book(req.body);
        await newBook.save();
        res.redirect("/");
    } catch (err) {
        if (err.name === "ValidationError") {
        return res.status(400).send("Validation Error: " + err.message);
        }
        console.error("Error saving book:", err);
        res.status(500).send("Something went wrong while saving the book");
    }
    });

    app.get("/books/view/:id", async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);
        if (!book) return renderNotFound(res, "This book does not exist.");
        res.render("books/view", { book });
    } catch (err) {
        console.error("Error loading book details:", err);
        res.status(500).send("Error loading book details");
    }
    });

    app
    .route("/books/edit/:id")
    .get(async (req, res) => {
        try {
        const book = await Book.findById(req.params.id);
        if (!book) return renderNotFound(res, "This book does not exist.");
        res.render("books/edit", { book });
        } catch (err) {
        console.error("Error loading edit page:", err);
        res.status(500).send("Error loading edit page");
        }
    })
    .post(async (req, res) => {
        try {
        const updatedBook = await Book.findByIdAndUpdate(req.params.id, req.body, {
            runValidators: true,
            new: true,
        });
        if (!updatedBook) return renderNotFound(res, "This book does not exist.");
        res.redirect("/");
        } catch (err) {
        if (err.name === "ValidationError") {
            return res.status(400).send("Validation Error: " + err.message);
        }
        console.error("Error updating book:", err);
        res.status(500).send("Something went wrong while updating");
        }
    });

    app.delete("/books/:id", async (req, res) => {
    try {
        const deletedBook = await Book.findByIdAndDelete(req.params.id);
        if (!deletedBook) return renderNotFound(res, "This book does not exist.");
        res.redirect("/");
    } catch (err) {
        console.error("Error deleting book:", err);
        res.status(500).send("Error deleting book");
    }
    });

    const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

    app.get("/books/search", async (req, res) => {
    try {
        let { query } = req.query;
        query = query ? query.trim() : "";

        if (!query) return res.redirect("/");

        const safeQuery = escapeRegex(query);
        const books = await Book.find({
        $or: [
            { title: { $regex: safeQuery, $options: "i" } },
            { author: { $regex: safeQuery, $options: "i" } },
        ],
        });

        res.render("books/search", { books, query });
    } catch (err) {
        console.error("Search error:", err);
        res.status(500).send("Server error during search");
    }
    });

    app.use((req, res) => {
    renderNotFound(res);
    });