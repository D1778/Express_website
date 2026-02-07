const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());

// 🔹 Serve frontend static files
app.use(express.static(path.join(__dirname, "../frontend")));

// 🔹 Home route → load frontend
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/home.html"));
});

// 🔹 API routes (keep this)
const employeeRoutes = require("./routes/employees");
app.use("/api/employees", employeeRoutes);

// 🔹 Port config (IMPORTANT for Render)
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
