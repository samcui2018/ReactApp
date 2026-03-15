const sql = require("mssql/msnodesqlv8");

// const dbConfig = {
//   server: process.env.DB_SERVER,
//   database: process.env.DB_NAME,
//   driver: "msnodesqlv8",
//   options: {
//     trustedConnection: true
//   }
// };
// const dbConfig = {
//   server: "SAM-HP\\SQLEXPRESS",          // e.g. localhost or MACHINE\\SQLEXPRESS
//   database: "SamCui",
//   driver: "msnodesqlv8",
//   options: {
//     trustedConnection: true,
//     trustServerCertificate: true
//   }
// };
const dbConfig = {
  connectionString:
    "Driver={ODBC Driver 18 for SQL Server};Server=SAM-HP\\SQLEXPRESS;Database=SamCui;Trusted_Connection=Yes;Encrypt=Yes;TrustServerCertificate=Yes;",
  options: {
    trustedConnection: true
  }
};
let poolPromise;

async function getPool() {
  if (!poolPromise) {
    poolPromise = sql.connect(dbConfig)
      .then(pool => {
        console.log("Connected to SQL Server");
        return pool;
      })
      .catch(err => {
        poolPromise = null;
        throw err;
      });
  }

  return poolPromise;
}

module.exports = {
  sql,
  getPool
};