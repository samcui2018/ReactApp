const util = require("util");

function errorHandler(err, req, res, next) {
  console.error("Raw error:");
  console.error(util.inspect(err, { depth: 10, colors: true }));

  res.status(500).json({
    message: "Internal server error",
    details:
      typeof err === "string"
        ? err
        : err?.message ||
          err?.originalError?.info?.message ||
          err?.toString?.() ||
          "Unknown error",
  });
}

module.exports = errorHandler;