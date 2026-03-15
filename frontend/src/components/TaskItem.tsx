import type { Task } from "../App";

type TaskItemProps = {
  task: Task;
  onToggleTask: (id: number) => void;
  onDeleteTask: (id: number) => void;
};

export default function TaskItem({
  task,
  onToggleTask,
  onDeleteTask,
}: TaskItemProps) {
  return (
    <li
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "12px",
        border: "1px solid #ccc",
        marginBottom: "10px",
        borderRadius: "8px",
      }}
    >
      <label style={{ display: "flex", gap: "10px", alignItems: "center" }}>
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggleTask(task.id)}
        />
        <span style={{ textDecoration: task.completed ? "line-through" : "none" }}>
          {task.title}
        </span>
      </label>

      <button onClick={() => onDeleteTask(task.id)}>Delete</button>
    </li>
  );
}