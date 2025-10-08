import React, { useState, useEffect, useMemo } from "react";
import axios from "axios";
import { HomeIcon, CheckCircle, ListCheck, Plus } from "lucide-react";
import TaskItem from "../components/TaskItem";
import TaskModal from "../components/TaskModal";

const API_BASE = "http://localhost:4000/api/tasks";

const AdminDashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [activeTab, setActiveTab] = useState("pending"); // "pending" or "completed"

  const fetchTasks = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) throw new Error("No auth token found");

      const res = await axios.get(`${API_BASE}/all`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.data.success) setTasks(res.data.tasks);
    } catch (error) {
      console.error("Error fetching tasks:", error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Separate tasks
  const pendingTasks = useMemo(
    () =>
      tasks.filter(
        (t) =>
          !t.completed ||
          (typeof t.completed === "string" && t.completed.toLowerCase() === "no")
      ),
    [tasks]
  );

  const completedTasks = useMemo(
    () =>
      tasks.filter(
        (t) =>
          t.completed === true ||
          t.completed === 1 ||
          (typeof t.completed === "string" && t.completed.toLowerCase() === "yes")
      ),
    [tasks]
  );

  const handleTaskSave = async (taskData) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) throw new Error("No auth token found");

      if (taskData._id) {
        await axios.put(`${API_BASE}/${taskData._id}/gp`, taskData, {
          headers: { Authorization: `Bearer ${token}` },
        });
      }

      fetchTasks();
      setShowModal(false);
      setSelectedTask(null);
    } catch (error) {
      console.error("Error saving task:", error);
    }
  };

  return (
    <div className="p-6">
      {/* HEADER */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <HomeIcon className="w-6 h-6 text-purple-500" /> Admin Dashboard
        </h1>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600 transition"
        >
          <Plus size={18} /> Add Task
        </button>
      </div>

      {/* TABS */}
      <div className="flex gap-4 mb-4">
        <button
          onClick={() => setActiveTab("pending")}
          className={`px-4 py-2 rounded ${
            activeTab === "pending"
              ? "bg-purple-500 text-white"
              : "bg-gray-100 text-gray-700"
          }`}
        >
          Pending ({pendingTasks.length})
        </button>
        <button
          onClick={() => setActiveTab("completed")}
          className={`px-4 py-2 rounded ${
            activeTab === "completed"
              ? "bg-purple-500 text-white"
              : "bg-gray-100 text-gray-700"
          }`}
        >
          Completed ({completedTasks.length})
        </button>
      </div>

      {/* TASK LIST */}
      <div className="space-y-4">
        {(activeTab === "pending" ? pendingTasks : completedTasks).length === 0 ? (
          <div className="text-center py-10 text-gray-500">
            {activeTab === "pending" ? "No pending tasks!" : "No completed tasks!"}
          </div>
        ) : (
          (activeTab === "pending" ? pendingTasks : completedTasks).map((task) => (
            <TaskItem
              key={task._id || task.id}
              task={task}
              onRefresh={fetchTasks}
              showCompleteCheckbox
              onEdit={() => {
                setSelectedTask(task);
                setShowModal(true);
              }}
            />
          ))
        )}
      </div>

      {/* MODAL */}
      <TaskModal
        isOpen={showModal}
        taskToEdit={selectedTask}
        onClose={() => {
          setShowModal(false);
          setSelectedTask(null);
        }}
        onSave={handleTaskSave}
      />
    </div>
  );
};

export default AdminDashboard;
