type TaskFormProps = {
  taskText: string;
  setTaskText: React.Dispatch<React.SetStateAction<string>>;
  onAddTask: (e: React.FormEvent<HTMLFormElement>) => void;
};

export default function TaskForm({
  taskText,
  setTaskText,
  onAddTask,
}: TaskFormProps) {
  return (
    <form
      onSubmit={onAddTask}
      style={{ display: "flex", gap: "10px", marginTop: "20px" }}
    >
      <input
        type="text"
        value={taskText}
        onChange={(e) => setTaskText(e.target.value)}
        placeholder="Enter a new task"
        style={{ flex: 1, padding: "10px" }}
      />
      <button type="submit" style={{ padding: "10px 16px" }}>
        Add
      </button>
    </form>
  );
}