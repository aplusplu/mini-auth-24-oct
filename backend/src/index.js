require("dotenv").config(); // corect, atenție la paranteze
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3042;

app.use(express.json());
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || "http://localhost:5173",
    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

const authRoutes = require("./routes/auth");
app.use("/", authRoutes);

app.listen(PORT, () => console.log(`Server kører på port ${PORT}`));
