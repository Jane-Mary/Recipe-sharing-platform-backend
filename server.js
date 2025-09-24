// server.js
import express from "express";

const app = express();

// Middleware to parse JSON request bodies
app.use(express.json());

// Sample route
app.get("/", (req, res) => {
  res.send("Hello, Express Backend!");
});

// Example API endpoint
app.get("/api/users", (req, res) => {
  res.json([
    { id: 1, name: "Jane" },
    { id: 2, name: "John" }
  ]);
});

// Start server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
