# Book-Management-System-MVC
A simple Books Library web application built with Node.js, Express js, MongoDB, and EJS using the MVC pattern.

---

# 📚 Books Library Web Application (MVC)

A full-stack **Books Management Web Application** built with **Node.js**, **Express.js**, **MongoDB (Mongoose)**, and **EJS** templating engine, structured using the **Model-View-Controller (MVC)** architectural pattern.

---

## ✨ Features

- **View All Books:** Display a clean, structured table of all stored books with title, author, publication year, and price.
- **Add New Book:** User-friendly form to add new book records directly to MongoDB.
- **Edit Book Details:** Pre-filled update form utilizing `method-override` for seamless `PUT` requests.
- **Delete Book:** Remove records cleanly using `DELETE` HTTP methods.
- **MVC Architecture:** Clean separation of concerns across Models, Views, Controllers, and Routes.

---

## 🛠️ Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** MongoDB & Mongoose ODM
- **Frontend / Views:** EJS (Embedded JavaScript Templates), HTML5, CSS3
- **Middleware:** `method-override`, `express.urlencoded`

---

## 📁 Project Structure

books-app/
├── controllers/
│   └── bookController.js   # CRUD business logic (async/await)
├── models/
│   └── Book.js             # Mongoose Book schema & validation
├── public/
│   └── style.css           # Application styling
├── routes/
│   └── bookRoutes.js       # Express routes (GET, POST, PUT, DELETE)
├── views/
│   ├── index.ejs           # Main books table view
│   ├── add.ejs             # Add new book form
│   └── edit.ejs            # Edit existing book form
├── .gitignore              # Ignored files (node_modules, .env)
├── app.js                  # Entry point & server configuration
└── package.json            # Dependencies & scripts
