import React, { useMemo, useState } from "react";
import { useOutletContext } from "react-router-dom";
import TaskItem from "../components/TaskItem";
import TaskModal from "../components/TaskModal";
import { CheckCircle } from "lucide-react";

const CompletePage = () => {
  const { tasks = [], refreshTasks } = useOutletContext();
  const [selectedTask, setSelectedTask] = useState(null);
  const [showModal, setShowModal] = useState(false);

  // Filter completed tasks
  const completedTasks = useMemo(
    () =>
      tasks.filter(t =>
        t.status === "Completed"
      ),
    [tasks]
  );

  return (
    <div className="p-6 space-y-6">
      {/* HEADER */}
      <div className="flex items-center gap-2">
        <CheckCircle className="w-6 h-6 text-green-500" />
        <h1 className="text-2xl font-bold">Completed Tasks</h1>
      </div>

      {/* TASK LIST */}
      <div className="space-y-4 mt-4">
        {completedTasks.length === 0 ? (
          <p className="text-gray-500">No completed tasks yet.</p>
        ) : (
          completedTasks.map(task => (
            <TaskItem
              key={task._id}
              task={task}
              onEdit={() => { setSelectedTask(task); setShowModal(true); }}
              onRefresh={refreshTasks}
              showCompleteCheckbox={false} // disable checkbox here
            />
          ))
        )}
      </div>

      {/* TASK MODAL */}
      <TaskModal
        isOpen={showModal}
        taskToEdit={selectedTask}
        onClose={() => { setShowModal(false); setSelectedTask(null); }}
        onSave={refreshTasks}
      />
    </div>
  );
};

export default CompletePage;
