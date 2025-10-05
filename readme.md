# 🧱 Task Manager API

A simple and beginner-friendly **RESTful API** built with **Node.js**, **Express**, and **MongoDB** that lets users **create**, **read**, **update**, and **delete (CRUD)** tasks.  
Perfect for learning backend fundamentals like routing, controllers, models, and database integration.

---

## 🚀 Features

- 📝 Create, read, update, and delete tasks  
- 💾 Store data in MongoDB using Mongoose  
- 🔧 Configurable via environment variables  
- ⚙️ Well-structured project architecture (MVC pattern)  
- 🔁 Automatic server reloads with Nodemon during development  

---

## 🧰 Tech Stack

| Category | Technology |
|-----------|-------------|
| Runtime | Node.js |
| Framework | Express.js |
| Database | MongoDB (via Mongoose) |
| Environment Config | dotenv |
| Dev Tool | nodemon |

---

## 📁 Folder Structure

├── .env
├── .gitignore
├── readme.md
├── server.js
└── src/
├── db/
│ └── connect.js
├── models/
│ └── Task.js
├── routes/
│ └── tasks.js
└── controllers/
  └── taskController.js
