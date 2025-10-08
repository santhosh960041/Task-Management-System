import express from "express";
import {
  createTask,
  getUserTasks,
  getTaskById,
  updateTask,
  deleteTask,
  getAllTasksAdmin
} from "../controller/taskController.js";
import authMiddleware from "../middleware/auth.js";
import verifyAdmin from "../middleware/verifyAdmin.js";

const taskRouter = express.Router();

// All routes require authentication
taskRouter.use(authMiddleware);

// Create a new task
taskRouter.post("/gp", (req, res, next) => {
  console.log("📥 Create Task route hit");
  next();
}, createTask);

// Get all tasks for the logged-in user
taskRouter.get("/gp", getUserTasks);

// taskRouter.get("/all", getAllTasksAdmin);

// Get a single task by ID
taskRouter.get("/:id/gp", getTaskById);

// Update a task by ID
taskRouter.put("/:id/gp", updateTask);

// Delete a task by ID
taskRouter.delete("/:id/gp", deleteTask);

export default taskRouter;