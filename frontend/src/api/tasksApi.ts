// export type Task = {
//   id: number;
//   title: string;
//   completed: boolean;
// };
import type { Task } from "../types/Task";

const API_BASE_URL = "http://localhost:3001/tasks";

export async function createTask(title: string): Promise<Task> {
  const response = await fetch(API_BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title }),
  });

  if (!response.ok) {
    throw new Error("Failed to create task");
  }

  return response.json();
}

export async function updateTask(task: Task): Promise<Task> {
  const response = await fetch(`${API_BASE_URL}/${task.id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(task),
  });

  if (!response.ok) {
    throw new Error("Failed to update task");
  }

  return response.json();
}

export async function deleteTask(id: number): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Failed to delete task");
  }
}

export async function clearCompletedTasks(): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/completed`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Failed to clear completed tasks");
  }
}