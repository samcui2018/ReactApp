const { sql, getPool } = require("../config/db");

function mapTask(row) {
  return {
    id: row.Id,
    title: row.Title,
    completed: Boolean(row.Completed),
  };
}

async function getAllTasks() {
  const pool = await getPool();

  // const result = await pool.request().query(`
  //   SELECT Id, Title, Completed
  //   FROM dbo.Tasks
  //   ORDER BY Id DESC
  // `);
  const result = await pool.request().execute("dbo.spGetAllTasks");

  return result.recordset.map(mapTask);
}

async function createTask(title) {
  const pool = await getPool();

  const result = await pool
    .request()
    .input("Title", sql.NVarChar(255), title)
    .query(`
      INSERT INTO dbo.Tasks (Title, Completed)
      OUTPUT INSERTED.Id, INSERTED.Title, INSERTED.Completed
      VALUES (@Title, 0)
    `);

  return mapTask(result.recordset[0]);
}

async function updateTask(id, title, completed) {
  const pool = await getPool();

  const result = await pool
    .request()
    .input("Id", sql.Int, id)
    .input("Title", sql.NVarChar(255), title)
    .input("Completed", sql.Bit, completed)
    .query(`
      UPDATE dbo.Tasks
      SET Title = @Title,
          Completed = @Completed
      OUTPUT INSERTED.Id, INSERTED.Title, INSERTED.Completed
      WHERE Id = @Id
    `);

  if (result.recordset.length === 0) {
    return null;
  }

  return mapTask(result.recordset[0]);
}

async function deleteTask(id) {
  const pool = await getPool();

  const result = await pool
    .request()
    .input("Id", sql.Int, id)
    .query(`
      DELETE FROM dbo.Tasks
      WHERE Id = @Id
    `);

  return result.rowsAffected[0] > 0;
}

async function clearCompletedTasks() {
  const pool = await getPool();

  const result = await pool.request().query(`
    DELETE FROM dbo.Tasks
    WHERE Completed = 1
  `);

  return result.rowsAffected[0];
}

module.exports = {
  getAllTasks,
  createTask,
  updateTask,
  deleteTask,
  clearCompletedTasks,
};