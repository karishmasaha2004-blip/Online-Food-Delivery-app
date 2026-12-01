const express = require("express");
const cors = require("cors");
require("dotenv").config();

const db = require("./config/database");
const authRoutes = require("./routes/auth");
const profileRoutes = require("./routes/profile");
const restaurantRoutes = require("./routes/restaurants");
const orderRoutes = require("./routes/orders");
const chatbotRoutes = require("./routes/chatbot");
const restaurantOwnerRoutes = require("./routes/restaurant-owner");

const app = express();

const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/restaurants", restaurantRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/chatbot", chatbotRoutes);
app.use("/api/restaurant-owner", restaurantOwnerRoutes);

app.get("/", (req, res) => {
    res.json({
        message: "FoodExpress API is running"
    });
});

app.get("/api/health", (req, res) => {
    res.json({
        status: "success",
        message: "FoodExpress backend is healthy"
    });
});

app.get("/api/db-test", async (req, res) => {
    try {
        await db.query("SELECT 1");

        res.json({
            status: "success",
            message: "MySQL database connected successfully"
        });
    } catch (error) {
        console.error("Database connection error:", error);

        res.status(500).json({
            status: "error",
            message: "MySQL database connection failed"
        });
    }
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`FoodExpress server running on port ${PORT}`);
});