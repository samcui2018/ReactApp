const tasksService = require("../services/tasksService");

async function getTasks(req, res, next) {
  try {
    const tasks = await tasksService.getAllTasks();
    res.json(tasks);
  } catch (error) {
    next(error);
  }
}

async function createTask(req, res, next) {
  try {
    const { title } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({ message: "Title is required" });
    }

    const newTask = await tasksService.createTask(title.trim());
    res.status(201).json(newTask);
  } catch (error) {
    next(error);
  }
}

async function updateTask(req, res, next) {
  try {
    const id = Number(req.params.id);
    const { title, completed } = req.body;

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "Valid task id is required" });
    }

    if (!title || !title.trim()) {
      return res.status(400).json({ message: "Title is required" });
    }

    if (typeof completed !== "boolean") {
      return res
        .status(400)
        .json({ message: "Completed must be a boolean value" });
    }

    const updatedTask = await tasksService.updateTask(
      id,
      title.trim(),
      completed
    );

    if (!updatedTask) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json(updatedTask);
  } catch (error) {
    next(error);
  }
}

async function deleteTask(req, res, next) {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "Valid task id is required" });
    }

    const deleted = await tasksService.deleteTask(id);

    if (!deleted) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.status(204).send();
  } catch (error) {
    next(error);
  }
}

async function clearCompletedTasks(req, res, next) {
  try {
    const deletedCount = await tasksService.clearCompletedTasks();
    res.status(200).json({
      message: "Completed tasks cleared",
      deletedCount,
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
  clearCompletedTasks,
};