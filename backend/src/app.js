const express = require("express");
const cors = require("cors");
const tasksRoutes = require("./routes/tasksRoutes");
const notFound = require("./middleware/notFound");
const errorHandler = require("./middleware/errorHandler");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ message: "Backend is running" });
});

app.get("/db-test", async (req, res, next) => {
  try {
    const pool = await getPool();
    const result = await pool.request().query("SELECT DB_NAME() AS DbName");
    res.json(result.recordset[0]);
  } catch (error) {
    next(error);
  }
});

app.use("/tasks", tasksRoutes);

app.use(notFound);
app.use(errorHandler);

const { getPool } = require("./config/db");



module.exports = app;