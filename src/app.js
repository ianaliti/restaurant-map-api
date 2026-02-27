const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");

const { checkJwt } = require("./auth/checkJwt");

function createApp() {
  const app = express();

  app.use(helmet());
  app.use(cors());
  app.use(express.json());
  app.use(morgan("dev"));

  app.get("/health", (req, res) => {
    res.json({ ok: true });
  });

  app.get("/api/public", (req, res) => {
    res.json({ message: "public ok" });
  });

  app.get("/api/private", checkJwt, (req, res) => {
    res.json({
      message: "private ok",
      auth: req.auth ? { payload: req.auth.payload } : null,
    });
  });

  app.use((err, req, res, next) => {
    void next;
    const status = err.status || err.statusCode || 500;
    res.status(status).json({
      error: err.code || "SERVER_ERROR",
      message: err.message || "Unexpected error",
    });
  });

  return app;
}

module.exports = { createApp };

