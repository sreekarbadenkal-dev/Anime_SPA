const express = require("express");
const path = require("path");

const app = express();

// 1️⃣ Serve real static files first
app.use(express.static(path.join(__dirname, "..", "frontend")));

// 2️⃣ SPA fallback (Express 5 safe)
app.use((req, res) => {
  res.sendFile(path.join(__dirname, "..", "frontend", "index.html"));
});

// 3️⃣ Start server
app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
