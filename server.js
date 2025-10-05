import express from "express";
import dotenv from "dotenv";
import connectDB from "./src/db/connect.js";
import tasksRouter from "./src/routes/tasks.js";

dotenv.config();
const app = express();
app.use(express.json());

app.use("/api/tasks", tasksRouter);

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
});
