const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const payrollRoutes = require("./routes/payrollRoutes");
const uploadRoutes = require("./routes/uploadRoutes");
const chatRoutes = require("./routes/chatRoutes");
const taxRoutes = require("./routes/taxRoutes");

const app = express();

app.use(cors());

app.use(express.json());

app.use("/uploads", express.static("src/uploads"));

app.use("/api/auth", authRoutes);

app.use("/api/payroll", payrollRoutes);

app.use("/api/upload", uploadRoutes);

app.use("/api/chat", chatRoutes);

app.use("/api/tax", taxRoutes);

module.exports = app;