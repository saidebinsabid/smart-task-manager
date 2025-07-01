"use client";

import { useState, useEffect } from "react";
import TaskForm from "@/components/TaskForm";
import TaskCard from "@/components/TaskCard";
import { Task } from "@/types/task";

export default function HomePage() {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    const savedTasks = localStorage.getItem("tasks");
    if (savedTasks) {
      try {
        setTasks(JSON.parse(savedTasks));
      } catch {
        localStorage.removeItem("tasks");
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (task: Task) => {
    setTasks((prev) => [task, ...prev]);
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const updateTask = (updatedTask: Task) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === updatedTask.id ? updatedTask : task))
    );
  };

  return (
    <main className="max-w-2xl mx-auto p-4 space-y-6">
      <div className="flex items-center justify-center space-x-3">
        <img src="/task.png" alt="task_image" className="w-8" />
        <h1 className="text-3xl font-bold">Smart Task Manager-PassLimits</h1>
      </div>

      <TaskForm onAdd={addTask} />

      {tasks.length === 0 && (
        <div className="bg-blue-200 rounded-2xl">
          <p className="text-center text-gray-500 py-12">
            No tasks yet. Add some!
          </p>
        </div>
      )}

      <div className="space-y-4">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onDelete={deleteTask}
            onUpdate={updateTask}
          />
        ))}
      </div>
    </main>
  );
}
