## 🧱 Task Manager API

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

## 🛠️ Technologies Used

* **Node.js 18+**
* **Express.js** — Web framework
* **MongoDB** — NoSQL database
* **Mongoose** — ODM for MongoDB
* **dotenv** — Environment configuration
* **nodemon** — For live reloading during development

---

## 📦 Installation

### Prerequisites

* Node.js 18+
* MongoDB installed and running locally or via [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)

---


### 🧰 Setup Instructions

1. **Clone the repository**

   ```bash
   git clone <repo-url>
   cd task-manager-api
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**

   Create a `.env` file in the project root:

   ```env
   PORT=1234
   MONGO_URI=mongodb://localhost:27017/taskmanager
   ```

4. **Run the development server**

   ```bash
   npm run dev
   ```

   *(Uses nodemon for auto-reload)*

5. **Access the API**

   ```
   http://localhost:1234/api/tasks
   ```

---

## 📁 Project Structure
```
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
```