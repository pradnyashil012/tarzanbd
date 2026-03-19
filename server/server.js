require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const entriesRouter = require("./routes/entries");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/entries", entriesRouter);

app.get("/", (req, res) => {
  res.json({ message: "PMx Directory API running" });
});

// MongoDB connection
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("Connected to MongoDB Atlas");
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err.message);
    process.exit(1);
  });
