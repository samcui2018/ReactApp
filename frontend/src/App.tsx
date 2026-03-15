import { useState } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import { useFetch } from "./hooks/useFetch";
import {
  createTask,
  updateTask,
  deleteTask as apiDeleteTask,
  clearCompletedTasks,
} from "./api/tasksApi";
// import type { Task } from "./api/tasksApi";
import type { Task } from "./types/Task";

type Filter = "all" | "active" | "completed";

export default function App() {
  const [taskText, setTaskText] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [submitting, setSubmitting] = useState(false);

  const {
    data: tasks = [],
    setData: setTasks,
    loading,
    error,
  } = useFetch<Task[]>("http://localhost:3001/tasks");

  async function handleAddTask(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = taskText.trim();
    if (!trimmed) return;

    try {
      setSubmitting(true);
      const newTask = await createTask(trimmed);
      setTasks((prev) => (prev ? [newTask, ...prev] : [newTask]));
      setTaskText("");
    } catch (err) {
      console.error("Failed to add task", err);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleToggleTask(id: number) {
    const taskToUpdate = tasks.find((task) => task.id === id);
    if (!taskToUpdate) return;

    const updatedTask = {
      ...taskToUpdate,
      completed: !taskToUpdate.completed,
    };

    try {
      const savedTask = await updateTask(updatedTask);
      setTasks((prev) =>
        prev
          ? prev.map((task) => (task.id === id ? savedTask : task))
          : []
      );
    } catch (err) {
      console.error("Failed to toggle task", err);
    }
  }

  async function handleDeleteTask(id: number) {
    try {
      await apiDeleteTask(id);
      setTasks((prev) =>
        prev ? prev.filter((task) => task.id !== id) : []
      );
    } catch (err) {
      console.error("Failed to delete task", err);
    }
  }

  async function handleClearCompleted() {
    try {
      await clearCompletedTasks();
      setTasks((prev) =>
        prev ? prev.filter((task) => !task.completed) : []
      );
    } catch (err) {
      console.error("Failed to clear completed tasks", err);
    }
  }

    // async function handleClearCompleted() {
    //   const completedTasks = tasks.filter((task) => task.completed);

    //   try {
    //     await Promise.all(completedTasks.map((task) => apiDeleteTask(task.id)));
    //     setTasks((prev) =>
    //       prev ? prev.filter((task) => !task.completed) : []
    //     );
    //   } catch (err) {
    //     console.error("Failed to clear completed tasks", err);
    //   }
    // }

  // const remainingCount = tasks.filter((task) => !task.completed).length;
  const remainingCount = (tasks ?? []).filter((task) => !task.completed).length;

  const filteredTasks = (tasks ?? []).filter((task) => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  const activeStyle = {
    backgroundColor: "#333",
    color: "white",
    border: "1px solid #333",
    padding: "6px 12px",
    borderRadius: "6px",
    cursor: "pointer",
  };

  const inactiveStyle = {
    backgroundColor: "white",
    color: "#333",
    border: "1px solid #ccc",
    padding: "6px 12px",
    borderRadius: "6px",
    cursor: "pointer",
  };

  if (loading) {
    return <p style={{ padding: "20px" }}>Loading tasks...</p>;
  }

  if (error) {
    return <p style={{ padding: "20px" }}>Error: {error}</p>;
  }

  return (
    <div style={{ maxWidth: "700px", margin: "40px auto", padding: "20px" }}>
      <h1>To-do List</h1>
      <p>Now fully driven by an API.</p>

      <TaskForm
        taskText={taskText}
        setTaskText={setTaskText}
        onAddTask={handleAddTask}
      />

      {submitting && <p style={{ marginTop: "10px" }}>Saving...</p>}

      <p style={{ marginTop: "16px" }}>
        {remainingCount} task{remainingCount !== 1 ? "s" : ""} remaining
      </p>

      <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
        <button
          onClick={() => setFilter("all")}
          style={filter === "all" ? activeStyle : inactiveStyle}
        >
          All
        </button>
        <button
          onClick={() => setFilter("active")}
          style={filter === "active" ? activeStyle : inactiveStyle}
        >
          Active
        </button>
        <button
          onClick={() => setFilter("completed")}
          style={filter === "completed" ? activeStyle : inactiveStyle}
        >
          Completed
        </button>
      </div>

      {tasks.some((task) => task.completed) && (
        <button
          onClick={handleClearCompleted}
          style={{
            marginTop: "15px",
            padding: "6px 12px",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Clear Completed
        </button>
      )}

      <TaskList
        tasks={filteredTasks}
        onToggleTask={handleToggleTask}
        onDeleteTask={handleDeleteTask}
      />
    </div>
  );
}