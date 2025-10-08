import React, { useState } from "react";
import { CheckCircle, Trash2, Edit } from "lucide-react";
import axios from "axios";

const API_BASE = "http://localhost:4000/api/tasks";

// Helper to get priority color
const getPriorityColor = (priority) => {
  switch ((priority || "Low").toLowerCase()) {
    case "high":
      return "bg-red-200 text-red-800";
    case "medium":
      return "bg-yellow-200 text-yellow-800";
    case "low":
    default:
      return "bg-green-200 text-green-800";
  }
};

const TaskItem = ({ task, onEdit, onRefresh, showCompleteCheckbox = true }) => {
  const [updating, setUpdating] = useState(false);

  // Toggle completed status
  const toggleComplete = async () => {
    if (!showCompleteCheckbox) return;
    setUpdating(true);
    try {
      const token = localStorage.getItem("token");
      if (!token) throw new Error("No auth token found");

      const newStatus =
        task.completed === "yes" || task.completed === true ? "no" : "yes";

      await axios.put(
        `${API_BASE}/${task._id}/gp`,
        { ...task, completed: newStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      onRefresh();
    } catch (error) {
      console.error("Error updating task:", error);
    } finally {
      setUpdating(false);
    }
  };

  // Delete task
  const deleteTask = async () => {
    if (!window.confirm("Are you sure you want to delete this task?")) return;

    setUpdating(true);
    try {
      const token = localStorage.getItem("token");
      if (!token) throw new Error("No auth token found");

      await axios.delete(`${API_BASE}/${task._id}/gp`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      onRefresh();
    } catch (error) {
      console.error("Error deleting task:", error);
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div className="border border-purple-100 rounded-xl p-4 flex items-center justify-between shadow-sm hover:shadow-md transition-shadow">
      {/* Left: Checkbox + Task info */}
      <div className="flex items-center gap-4 min-w-0">
        {showCompleteCheckbox && (
          <button onClick={toggleComplete} disabled={updating}>
            <CheckCircle
              className={`w-5 h-5 ${
                task.completed === "yes" || task.completed === true
                  ? "text-green-500"
                  : "text-gray-300"
              }`}
            />
          </button>
        )}
        <div className="min-w-0">
          <p
            className={`font-medium text-gray-800 truncate ${
              task.completed === "yes" || task.completed === true
                ? "line-through text-gray-400"
                : ""
            }`}
          >
            {task.title}
          </p>
          <p className="text-sm text-gray-500 truncate">{task.description}</p>
        </div>
      </div>

      {/* Right: Priority & Due Date + Buttons */}
      <div className="flex flex-col items-end gap-1 min-w-max">
        <span
          className={`text-xs font-semibold px-2 py-1 rounded-full ${getPriorityColor(
            task.priority
          )}`}
        >
          {task.priority || "Low"}
        </span>
        <span className="text-xs text-gray-400">
          Due: {task.dueDate?.split("T")[0] || "N/A"}
        </span>

        <div className="flex items-center gap-2 mt-1">
          <button
            onClick={onEdit}
            className="p-2 hover:bg-purple-100 rounded-lg transition-colors text-gray-500 hover:text-purple-600"
          >
            <Edit className="w-4 h-4" />
          </button>
          <button
            onClick={deleteTask}
            className="p-2 hover:bg-red-100 rounded-lg transition-colors text-red-500 hover:text-red-600"
            disabled={updating}
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskItem;
