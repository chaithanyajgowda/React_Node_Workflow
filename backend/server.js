const express = require("express");
const cors = require("cors");


const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend running");
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});







app.post("/api/login", (req, res) => {
  const { email, password } = req.body;

  // simple mock validation
  if (email && password) {
    res.json({
      success: true,
      message: "Login successful"
    });
  } else {
    res.status(400).json({
      success: false,
      message: "Email and password required"
    });
  }
});

// Mock workflow data
const workflows = [
  {
    id: "wf001",
    name: "Daily ETL Pipeline",
    status: "Running",
    startTime: "2026-01-17T08:00:00Z",
    owner: "India"
  },
  {
    id: "wf002",
    name: "Weekly Report Generation",
    status: "Completed",
    startTime: "2026-01-16T09:00:00Z",
    owner: "USA"
  },
  {
    id: "wf003",
    name: "Monthly Backup",
    status: "Failed",
    startTime: "2026-01-01T02:00:00Z",
    owner: "UK"
  }
];

// GET /api/workflows
app.get("/api/workflows", (req, res) => {
  res.json(workflows);
});

