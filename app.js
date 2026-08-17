const path = require("path");
const express = require("express");

function createApp() {
  const app = express();

  app.use(express.json());
  app.use(express.static(path.join(__dirname, "public")));

  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", uptime: process.uptime() });
  });

  app.get("/api/hello", (req, res) => {
    const name = typeof req.query.name === "string" && req.query.name.trim()
      ? req.query.name.trim()
      : "World";
    res.json({ message: `Hello, ${name}!` });
  });

  return app;
}

module.exports = { createApp };
