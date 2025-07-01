"use client";

import { useState } from "react";
import { Task } from "@/types/task";
import {
  CheckCircleIcon,
  XCircleIcon,
  PlusCircleIcon,
  PencilIcon,
} from "@heroicons/react/24/solid";
import EditTaskModal from "./EditTaskModal";

type Props = {
  task: Task;
  onDelete: (id: string) => void;
  onUpdate: (updatedTask: Task) => void;
};

const TaskCard = ({ task, onDelete, onUpdate }: Props) => {
  const [subtasks, setSubtasks] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);

  const getSuggestions = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/suggest-subtasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: task.title }),
      });
      const data = await res.json();
      setSubtasks(Array.isArray(data.suggestions) ? data.suggestions : []);
    } catch (err) {
      console.error(err);
      alert("Failed to get suggestions.");
      setSubtasks([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-lg border border-gray-200">
        <div className="flex justify-between items-center mb-2">
          <h2 className="text-2xl font-semibold text-gray-800">{task.title}</h2>
          <span
            className={`text-xs font-medium px-2 py-1 rounded-full ${
              task.status === "completed"
                ? "bg-green-100 text-green-700"
                : "bg-yellow-100 text-yellow-700"
            }`}
          >
            {task.status}
          </span>
        </div>

        <p className="text-gray-600 mb-1">{task.description}</p>
        <p className="text-sm text-gray-500 mb-4">
          Due: <time>{task.dueDate}</time>
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          <button
            onClick={getSuggestions}
            disabled={loading}
            className="flex items-center gap-2 bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white px-3 py-1 rounded"
          >
            <PlusCircleIcon className="w-5 h-5" />
            {loading ? "Loading..." : "Suggest Subtasks"}
          </button>

          <button
            onClick={() => setIsEditOpen(true)}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded"
          >
            <PencilIcon className="w-5 h-5" />
            Edit
          </button>

          <button
            onClick={() => onDelete(task.id)}
            className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded"
          >
            <XCircleIcon className="w-5 h-5" />
            Delete
          </button>
        </div>

        {subtasks.length > 0 && (
          <div className="space-y-2">
            {subtasks.map((sub, i) => (
              <div
                key={i}
                className="flex items-center gap-2 bg-gray-100 p-2 rounded shadow-sm"
              >
                <CheckCircleIcon className="w-5 h-5 text-green-500" />
                <span>{sub}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {isEditOpen && (
        <EditTaskModal
          task={task}
          onClose={() => setIsEditOpen(false)}
          onUpdate={(updatedTask) => {
            onUpdate(updatedTask);
            setIsEditOpen(false);
          }}
        />
      )}
    </>
  );
};

export default TaskCard;
