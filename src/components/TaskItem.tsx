"use client";

import { useState } from "react";
import type { Task } from "@/lib/store";
import TaskForm from "./TaskForm";

interface TaskItemProps {
  task: Task;
  onToggle: (id: string, completed: boolean) => Promise<void>;
  onUpdate: (id: string, data: { title: string; description: string }) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

export default function TaskItem({ task, onToggle, onUpdate, onDelete }: TaskItemProps) {
  const [editing, setEditing] = useState(false);
  const [deleting, setDeleting] = useState(false);

  async function handleToggle() {
    await onToggle(task.id, !task.completed);
  }

  async function handleUpdate(data: { title: string; description: string }) {
    await onUpdate(task.id, data);
    setEditing(false);
  }

  async function handleDelete() {
    setDeleting(true);
    await onDelete(task.id);
  }

  if (editing) {
    return (
      <li className="rounded-2xl border border-violet-100 bg-violet-50 p-4 shadow-sm">
        <TaskForm
          initial={task}
          onSubmit={handleUpdate}
          onCancel={() => setEditing(false)}
          submitLabel="Save Changes"
        />
      </li>
    );
  }

  return (
    <li
      className={`group flex items-start gap-4 rounded-2xl border p-4 shadow-sm transition-all ${
        task.completed
          ? "border-gray-100 bg-gray-50"
          : "border-gray-200 bg-white hover:shadow-md"
      }`}
    >
      {/* Checkbox */}
      <button
        onClick={handleToggle}
        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition ${
          task.completed
            ? "border-violet-500 bg-violet-500"
            : "border-gray-300 hover:border-violet-400"
        }`}
        aria-label={task.completed ? "Mark incomplete" : "Mark complete"}
      >
        {task.completed && (
          <svg className="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        )}
      </button>

      {/* Content */}
      <div className="min-w-0 flex-1">
        <p
          className={`text-sm font-medium leading-snug ${
            task.completed ? "text-gray-400 line-through" : "text-gray-800"
          }`}
        >
          {task.title}
        </p>
        {task.description && (
          <p className={`mt-0.5 text-xs leading-relaxed ${task.completed ? "text-gray-300" : "text-gray-500"}`}>
            {task.description}
          </p>
        )}
      </div>

      {/* Actions */}
      <div className="flex shrink-0 gap-1 opacity-0 transition group-hover:opacity-100">
        <button
          onClick={() => setEditing(true)}
          className="rounded-lg p-1.5 text-gray-400 transition hover:bg-gray-100 hover:text-violet-600"
          aria-label="Edit task"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536M9 11l6-6 3 3-6 6H9v-3z" />
          </svg>
        </button>
        <button
          onClick={handleDelete}
          disabled={deleting}
          className="rounded-lg p-1.5 text-gray-400 transition hover:bg-red-50 hover:text-red-500"
          aria-label="Delete task"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M9 7h6m2 0a1 1 0 00-1-1h-4a1 1 0 00-1 1m-2 0h10" />
          </svg>
        </button>
      </div>
    </li>
  );
}
