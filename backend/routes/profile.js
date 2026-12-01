const express = require("express");

const db = require("../config/database");
const authenticateToken = require("../middleware/authMiddleware");

const router = express.Router();


// GET PROFILE
router.get("/", authenticateToken, async (req, res) => {
    try {
        const [users] = await db.query(
            `SELECT id, name, email, phone, address, role, created_at
             FROM users
             WHERE id = ?`,
            [req.user.id]
        );

        if (users.length === 0) {
            return res.status(404).json({
                status: "error",
                message: "User not found"
            });
        }

        res.json({
            status: "success",
            user: users[0]
        });

    } catch (error) {
        console.error("Get profile error:", error);

        res.status(500).json({
            status: "error",
            message: "Failed to load profile"
        });
    }
});


// UPDATE PROFILE
router.put("/", authenticateToken, async (req, res) => {
    try {
        const { name, email, phone, address } = req.body;

        if (!name || !email) {
            return res.status(400).json({
                status: "error",
                message: "Name and email are required"
            });
        }

        await db.query(
            `UPDATE users
             SET name = ?,
                 email = ?,
                 phone = ?,
                 address = ?
             WHERE id = ?`,
            [
                name.trim(),
                email.trim(),
                phone || null,
                address || null,
                req.user.id
            ]
        );

        const [users] = await db.query(
            `SELECT id, name, email, phone, address, role, created_at
             FROM users
             WHERE id = ?`,
            [req.user.id]
        );

        res.json({
            status: "success",
            message: "Profile updated successfully",
            user: users[0]
        });

    } catch (error) {
        console.error("Update profile error:", error);

        if (error.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                status: "error",
                message: "Email is already registered"
            });
        }

        res.status(500).json({
            status: "error",
            message: "Failed to update profile"
        });
    }
});


module.exports = router;