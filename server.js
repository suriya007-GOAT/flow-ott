const express = require("express");
const path = require("path");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// serve frontend
app.use(express.static(path.join(__dirname)));

// serve videos
app.use("/videos", express.static(path.join(__dirname, "videos")));

// dummy login
app.post("/api/login", (req, res) => {
  const { email, password } = req.body;

  if (email === "admin@flow.com" && password === "123456") {
    return res.json({ success: true });
  }

  res.status(401).json({ success: false });
});

app.listen(PORT, () => {
  console.log(`🔥 Server running on http://localhost:${PORT}`);
});
