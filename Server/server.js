const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./src/config/db");
const auth = require("./src/middlewares/authMiddleware");

const app = express();
connectDB();

app.use(cors());
app.use(express.json());

app.get("/api/test", (req, res) => {
  res.json({ message: "Hello from backend" });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
app.use("/api/auth", require("./src/routes/authRoutes"));

app.get("/api/protected", auth, (req, res) => {
  res.json({ message: "You are authorized", userId: req.userId });
});

app.use("/api/notes", require("./src/routes/notesRoutes"));
