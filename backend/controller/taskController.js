import Task from "../model/taskModel.js";


// Create a new task
export const createTask = async (req, res) => {
  try {
    const { title, description, priority, dueDate, status } = req.body;

    if (!title) {
      return res.status(400).json({ success: false, message: "Title is required" });
    }

    const task = new Task({
      title,
      description,
      priority,
      dueDate,
      status: status || "Pending",
      owner: req.user._id
    });

    const saved = await task.save();

    return res.status(201).json({ success: true, task: saved });

  } catch (err) {
    console.error("Error creating task:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

// Get all tasks for the logged-in user
export const getUserTasks = async (req, res) => {
  try {

    let tasks;

    const userData = req.user.toObject();

    if (userData.role == "admin") {
      tasks = await Task.find().sort({ updatedAt: -1, createdAt: -1 });
    }

    else {
      tasks = await Task.find({ owner: userData._id }).sort({ updatedAt: -1, createdAt: -1 });
    }

    return res.status(200).json({ success: true, count: tasks.length, tasks });
  } catch (err) {
    console.error("Error fetching tasks:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

// Get a single task by ID
export const getTaskById = async (req, res) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, owner: req.user._id });

    if (!task) {
      return res.status(204).json({ success: false, message: "Task not found" });
    }

    return res.status(200).json({ success: true, task });
  } catch (err) {
    console.error("Error fetching task:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

// Update a task by ID
export const updateTask = async (req, res) => {
  try {
    const data = { ...req.body };

    // if (data.completed !== undefined) {
    //   data.status = data.completed === "yes" || data.completed === true ? "Completed" : "Pending";
    //   delete data.completed;
    // }

    const updated = await Task.findOneAndUpdate(
      { _id: req.params.id },
      data,
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({ success: false, message: "Task not found" });
    }

    return res.status(200).json({ success: true, task: updated });

  } catch (err) {
    console.error("Error updating task:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

// Delete a task by ID
export const deleteTask = async (req, res) => {
  try {
    const deleted = await Task.findOneAndDelete({ _id: req.params.id, owner: req.user._id });

    if (!deleted) {
      return res.status(404).json({ success: false, message: "Task not found or access denied" });
    }

    return res.status(200).json({ success: true, message: "Task deleted successfully" });
  } catch (err) {
    console.error("Error deleting task:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};
// Admin: Get all tasks from all users
export const getAllTasksAdmin = async (req, res) => {
  try {
    const tasks = await Task.find().sort({ updatedAt: -1, createdAt: -1 });
    return res.status(200).json({ success: true, count: tasks.length, tasks });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
