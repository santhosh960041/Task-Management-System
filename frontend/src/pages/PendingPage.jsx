import React, { useMemo, useState } from "react";
import { layoutClasses, SORT_OPTIONS } from "../assets/dummy";
import { ListCheck, Plus, Clock, Filter } from "lucide-react";
import { useOutletContext } from "react-router-dom";
import TaskItem from "../components/TaskItem";
import TaskModal from "../components/TaskModal";

const PendingPage = () => {
  const { tasks = [], refreshTasks } = useOutletContext();
  const [sortBy, setSortBy] = useState("newest");
  const [selectedTask, setSelectedTask] = useState(null);
  const [showModal, setShowModal] = useState(false);

  // Filter only pending tasks

  const pendingTasks = useMemo(
    () => tasks.filter(
        (t) => t.status !== "Completed")
    , [tasks]
  );

  // Sort pending tasks
  const sortedPendingTasks = useMemo(() => {
    const sorted = [...pendingTasks];
    if (sortBy === "newest") {
      sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    } else if (sortBy === "oldest") {
      sorted.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
    } else if (sortBy === "priority") {
      const order = { high: 3, medium: 2, low: 1 };
      sorted.sort(
        (a, b) => order[b.priority?.toLowerCase()] - order[a.priority?.toLowerCase()]
      );
    }
    return sorted;
  }, [pendingTasks, sortBy]);

  return (
    <div className={layoutClasses.container}>
      {/* Header */}
      <div className={layoutClasses.headerWrapper}>
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 flex items-center gap-2">
            <ListCheck className="text-purple-500" /> Pending Tasks
          </h1>
          <p className="text-sm text-gray-500 mt-1 ml-7">
            {sortedPendingTasks.length} pending task
            {sortedPendingTasks.length !== 1 && "s"} needing your attention
          </p>
        </div>

      </div>

      {/* Add Task Button */}
      <div
        className={layoutClasses.addBox}
        onClick={() => setShowModal(true)}
      >
        <div className="flex items-center justify-center gap-3 text-gray-500 group-hover:text-purple-600 transition-colors">
          <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm group-hover:shadow-md transition-all duration-200">
            <Plus className="text-purple-500" size={18} />
          </div>
          <span className="font-medium">Add New Task</span>
        </div>
      </div>

      {/* Task List */}
      <div className="space-y-4">
        {sortedPendingTasks.length === 0 ? (
          <div className={layoutClasses.emptyState}>
            <div className="max-w-xs mx-auto py-6">
              <div className={layoutClasses.emptyIconBg}>
                <Clock className="w-8 h-8 text-purple-500" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                All caught up!
              </h3>
              <p className="text-sm text-gray-500 mb-4">
                No pending tasks – great work!
              </p>
              <button
                onClick={() => setShowModal(true)}
                className={layoutClasses.emptyBtn}
              >
                Create New Task
              </button>
            </div>
          </div>
        ) : (
          sortedPendingTasks.map((task) => (
            <TaskItem
              key={task._id || task.id}
              task={task}
              showCompleteCheckbox
              onEdit={() => {
                setSelectedTask(task);
                setShowModal(true);
              }}
              onRefresh={refreshTasks}
            />
          ))
        )}
      </div>

      {/* Task Modal */}
      <TaskModal
        isOpen={showModal || !!selectedTask}
        taskToEdit={selectedTask}
        onClose={() => {
          setShowModal(false);
          setSelectedTask(null);
          refreshTasks();
        }}
        onSave={refreshTasks}
      />
    </div>
  );
};

export default PendingPage;
