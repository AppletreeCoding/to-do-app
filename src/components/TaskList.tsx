"use client";

import { useState, useEffect, useCallback } from "react";
import type { Task } from "@/lib/store";
import TaskItem from "./TaskItem";
import TaskForm from "./TaskForm";

type Filter = "all" | "active" | "completed";

export default function TaskList() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<Filter>("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTasks = useCallback(async () => {
    try {
      const res = await fetch("/api/tasks");
      if (!res.ok) throw new Error("Failed to load tasks");
      setTasks(await res.json());
    } catch {
      setError("Could not load tasks. Please refresh.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchTasks(); }, [fetchTasks]);

  async function handleAdd(data: { title: string; description: string }) {
    const res = await fetch("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (res.ok) {
      const task: Task = await res.json();
      setTasks((prev) => [task, ...prev]);
    }
  }

  async function handleToggle(id: string, completed: boolean) {
    const res = await fetch(`/api/tasks/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed }),
    });
    if (res.ok) {
      const updated: Task = await res.json();
      setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
    }
  }

  async function handleUpdate(id: string, data: { title: string; description: string }) {
    const res = await fetch(`/api/tasks/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (res.ok) {
      const updated: Task = await res.json();
      setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
    }
  }

  async function handleDelete(id: string) {
    const res = await fetch(`/api/tasks/${id}`, { method: "DELETE" });
    if (res.ok) {
      setTasks((prev) => prev.filter((t) => t.id !== id));
    }
  }

  async function handleClearCompleted() {
    const completed = tasks.filter((t) => t.completed);
    await Promise.all(completed.map((t) => handleDelete(t.id)));
  }

  const filtered = tasks.filter((t) => {
    if (filter === "active") return !t.completed;
    if (filter === "completed") return t.completed;
    return true;
  });

  const activeCount = tasks.filter((t) => !t.completed).length;
  const completedCount = tasks.filter((t) => t.completed).length;

  return (
    <div className="flex flex-col gap-6">
      {/* Add Task Form */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
        <h2 className="mb-4 text-sm font-semibold uppercase tracking-widest text-gray-400">
          New Task
        </h2>
        <TaskForm onSubmit={handleAdd} submitLabel="Add Task" />
      </div>

      {/* Filter Tabs + Stats */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex rounded-xl border border-gray-200 bg-white p-1 shadow-sm">
          {(["all", "active", "completed"] as Filter[]).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-lg px-4 py-1.5 text-xs font-semibold capitalize transition ${
                filter === f
                  ? "bg-violet-600 text-white shadow-sm"
                  : "text-gray-500 hover:text-gray-800"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
        <span className="text-xs text-gray-400">
          {activeCount} remaining
        </span>
      </div>

      {/* Task List */}
      {loading ? (
        <div className="flex justify-center py-12">
          <div className="h-6 w-6 animate-spin rounded-full border-2 border-violet-600 border-t-transparent" />
        </div>
      ) : error ? (
        <p className="rounded-2xl bg-red-50 p-4 text-center text-sm text-red-500">{error}</p>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-200 py-16 text-center">
          <p className="text-sm text-gray-400">
            {filter === "completed" ? "No completed tasks yet." : filter === "active" ? "All caught up!" : "No tasks yet — add one above."}
          </p>
        </div>
      ) : (
        <ul className="flex flex-col gap-2">
          {filtered.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={handleToggle}
              onUpdate={handleUpdate}
              onDelete={handleDelete}
            />
          ))}
        </ul>
      )}

      {/* Clear Completed */}
      {completedCount > 0 && (
        <div className="flex justify-end">
          <button
            onClick={handleClearCompleted}
            className="text-xs text-gray-400 underline-offset-2 transition hover:text-red-500 hover:underline"
          >
            Clear {completedCount} completed
          </button>
        </div>
      )}
    </div>
  );
}
