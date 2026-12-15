
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors({
    origin: "https://youssef11423.github.io"
}));

app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        message: "Youssef Portfolio Backend is running!"
    });
});

app.get("/api/health", (req, res) => {
    res.json({
        status: "OK",
        database: mongoose.connection.readyState === 1
            ? "Connected"
            : "Disconnected"
    });
});

const PORT = process.env.PORT || 3000;

async function startServer() {
    try {
        if (process.env.MONGODB_URI) {
            await mongoose.connect(process.env.MONGODB_URI);
            console.log("MongoDB Connected");
        } else {
            console.log("MongoDB URI not configured yet");
        }

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Server Error:", error.message);
        process.exit(1);
    }
}

startServer();
