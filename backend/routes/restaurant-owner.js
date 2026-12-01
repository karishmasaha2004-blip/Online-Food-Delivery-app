
const express = require("express");
const router = express.Router();

const db = require("../config/database");
const authenticateToken = require("../middleware/authMiddleware");

// Get restaurant belonging to logged-in owner
router.get("/restaurant", authenticateToken, async (req, res) => {
    try {
        if (req.user.role !== "restaurant_owner") {
            return res.status(403).json({
                status: "error",
                message: "Restaurant owner access required"
            });
        }

        const [restaurants] = await db.query(
            `SELECT
                id,
                name,
                cuisine,
                category,
                rating,
                reviews_count,
                delivery_time,
                delivery_fee,
                min_order,
                address,
                phone,
                image_url,
                is_open,
                is_featured,
                promo
             FROM restaurants
             WHERE owner_id = ?`,
            [req.user.id]
        );

        if (restaurants.length === 0) {
            return res.status(404).json({
                status: "error",
                message: "No restaurant found for this owner"
            });
        }

        res.json({
            status: "success",
            restaurant: restaurants[0]
        });

    } catch (error) {
        console.error("Partner restaurant error:", error);

        res.status(500).json({
            status: "error",
            message: "Failed to fetch restaurant"
        });
    }
});
// Get dashboard statistics
router.get("/stats", authenticateToken, async (req, res) => {
    try {
        if (req.user.role !== "restaurant_owner") {
            return res.status(403).json({
                status: "error",
                message: "Restaurant owner access required"
            });
        }

        // Find the restaurant owned by this user
        const [restaurants] = await db.query(
            `SELECT id
             FROM restaurants
             WHERE owner_id = ?`,
            [req.user.id]
        );

        if (restaurants.length === 0) {
            return res.status(404).json({
                status: "error",
                message: "No restaurant found for this owner"
            });
        }

        const restaurantId = restaurants[0].id;
        const [menuCount] = await db.query(
    `SELECT COUNT(*) AS menuItems
     FROM menu_items
     WHERE restaurant_id = ?`,
    [restaurantId]
);

        // Today's orders and sales
        const [todayStats] = await db.query(
            `SELECT
                COUNT(DISTINCT o.id) AS today_orders,
                COALESCE(SUM(oi.subtotal), 0) AS today_sales
             FROM orders o
             JOIN order_items oi
                ON o.id = oi.order_id
             WHERE oi.restaurant_id = ?
             AND DATE(o.created_at) = CURDATE()`,
            [restaurantId]
        );

        // Total orders
        const [totalStats] = await db.query(
            `SELECT COUNT(DISTINCT o.id) AS total_orders
             FROM orders o
             JOIN order_items oi
                ON o.id = oi.order_id
             WHERE oi.restaurant_id = ?`,
            [restaurantId]
        );

      res.json({

    status: "success",

    stats: {

        todayOrders: Number(todayStats[0].today_orders || 0),

        todaySales: Number(todayStats[0].today_sales || 0),

        totalOrders: Number(totalStats[0].total_orders || 0),

        menuItems: Number(menuCount[0].menuItems || 0)

    }

});

    } catch (error) {
        console.error("Partner statistics error:", error);

        res.status(500).json({
            status: "error",
            message: "Failed to fetch dashboard statistics"
        });
    }
});
// Get recent orders for owner's restaurant
router.get("/orders", authenticateToken, async (req, res) => {
    try {
        if (req.user.role !== "restaurant_owner") {
            return res.status(403).json({
                status: "error",
                message: "Restaurant owner access required"
            });
        }

        // Find owner's restaurant
        const [restaurants] = await db.query(
            `SELECT id
             FROM restaurants
             WHERE owner_id = ?`,
            [req.user.id]
        );

        if (restaurants.length === 0) {
            return res.status(404).json({
                status: "error",
                message: "No restaurant found for this owner"
            });
        }

        const restaurantId = restaurants[0].id;

        // Get latest orders for this restaurant
      const [orders] = await db.query(
    `SELECT
        o.id,
        o.total_amount,
        o.status,
        o.created_at,
        u.name AS customer_name,
        SUM(oi.subtotal) AS subtotal
     FROM orders o
     JOIN users u
        ON o.user_id = u.id
     JOIN order_items oi
        ON o.id = oi.order_id
     WHERE oi.restaurant_id = ?
     GROUP BY
        o.id,
        o.total_amount,
        o.status,
        o.created_at,
        u.name
     ORDER BY o.created_at DESC
     LIMIT 5`,
    [restaurantId]
);

        res.json({
            status: "success",
            orders: orders
        });

    } catch (error) {
        console.error("Partner orders error:", error);

        res.status(500).json({
            status: "error",
            message: "Failed to fetch restaurant orders"
        });
    }
});

// Get popular menu items for owner's restaurant
router.get("/menu", authenticateToken, async (req, res) => {
    try {
        if (req.user.role !== "restaurant_owner") {
            return res.status(403).json({
                status: "error",
                message: "Restaurant owner access required"
            });
        }

        const [restaurants] = await db.query(
            `SELECT id
             FROM restaurants
             WHERE owner_id = ?`,
            [req.user.id]
        );

        if (restaurants.length === 0) {
            return res.status(404).json({
                status: "error",
                message: "No restaurant found for this owner"
            });
        }

        const restaurantId = restaurants[0].id;

        const [menuItems] = await db.query(
            `SELECT
                id,
                name,
                description,
                price,
                category,
                is_veg,
                is_available,
                is_popular
             FROM menu_items
             WHERE restaurant_id = ?
             AND is_popular = TRUE
             AND is_available = TRUE
             ORDER BY id ASC`,
            [restaurantId]
        );

        res.json({
            status: "success",
            menuItems: menuItems
        });

    } catch (error) {
        console.error("Partner menu error:", error);

        res.status(500).json({
            status: "error",
            message: "Failed to fetch menu items"
        });
    }
});
// Get all menu items for menu management
router.get("/menu/all", authenticateToken, async (req, res) => {
    try {
        if (req.user.role !== "restaurant_owner") {
            return res.status(403).json({
                status: "error",
                message: "Restaurant owner access required"
            });
        }

        const [restaurants] = await db.query(
            `SELECT id
             FROM restaurants
             WHERE owner_id = ?`,
            [req.user.id]
        );

        if (restaurants.length === 0) {
            return res.status(404).json({
                status: "error",
                message: "No restaurant found for this owner"
            });
        }

        const restaurantId = restaurants[0].id;

        const [menuItems] = await db.query(
            `SELECT
                id,
                name,
                description,
                price,
                category,
                is_veg,
                is_available,
                is_popular
             FROM menu_items
             WHERE restaurant_id = ?
             ORDER BY id ASC`,
            [restaurantId]
        );

        res.json({
            status: "success",
            menuItems: menuItems
        });

    } catch (error) {
        console.error("All menu items error:", error);

        res.status(500).json({
            status: "error",
            message: "Failed to fetch menu items"
        });
    }
});
// Get this month's statistics for owner's restaurant
router.get("/monthly-stats", authenticateToken, async (req, res) => {
    try {
        if (req.user.role !== "restaurant_owner") {
            return res.status(403).json({
                status: "error",
                message: "Restaurant owner access required"
            });
        }

        const [restaurants] = await db.query(
            `SELECT id
             FROM restaurants
             WHERE owner_id = ?`,
            [req.user.id]
        );

        if (restaurants.length === 0) {
            return res.status(404).json({
                status: "error",
                message: "No restaurant found for this owner"
            });
        }

        const restaurantId = restaurants[0].id;

        const [stats] = await db.query(
            `SELECT
                COUNT(DISTINCT o.id) AS monthlyOrders,
                COALESCE(SUM(oi.subtotal), 0) AS monthlyRevenue
             FROM orders o
             JOIN order_items oi
                ON o.id = oi.order_id
             WHERE oi.restaurant_id = ?
             AND o.created_at >= DATE_FORMAT(CURDATE(), '%Y-%m-01')`,
            [restaurantId]
        );

        const monthlyOrders = Number(stats[0].monthlyOrders || 0);
        const monthlyRevenue = Number(stats[0].monthlyRevenue || 0);

        const averageOrder =
            monthlyOrders > 0
                ? monthlyRevenue / monthlyOrders
                : 0;

        res.json({
            status: "success",
            stats: {
                monthlyOrders,
                monthlyRevenue,
                averageOrder
            }
        });

    } catch (error) {
        console.error("Monthly statistics error:", error);

        res.status(500).json({
            status: "error",
            message: "Failed to fetch monthly statistics"
        });
    }
});
// Get restaurant status
router.get("/status", authenticateToken, async (req, res) => {
    try {
        if (req.user.role !== "restaurant_owner") {
            return res.status(403).json({
                status: "error",
                message: "Restaurant owner access required"
            });
        }

        const [restaurants] = await db.query(
            `SELECT id, name, is_open
             FROM restaurants
             WHERE owner_id = ?`,
            [req.user.id]
        );

        if (restaurants.length === 0) {
            return res.status(404).json({
                status: "error",
                message: "No restaurant found for this owner"
            });
        }

        res.json({
            status: "success",
            restaurant: restaurants[0]
        });

    } catch (error) {
        console.error("Get restaurant status error:", error);

        res.status(500).json({
            status: "error",
            message: "Failed to fetch restaurant status"
        });
    }
});


// Update restaurant status
router.put("/status", authenticateToken, async (req, res) => {
    try {
        if (req.user.role !== "restaurant_owner") {
            return res.status(403).json({
                status: "error",
                message: "Restaurant owner access required"
            });
        }

        const { isOpen } = req.body;

        if (typeof isOpen !== "boolean") {
            return res.status(400).json({
                status: "error",
                message: "isOpen must be true or false"
            });
        }

        const [restaurants] = await db.query(
            `SELECT id
             FROM restaurants
             WHERE owner_id = ?`,
            [req.user.id]
        );

        if (restaurants.length === 0) {
            return res.status(404).json({
                status: "error",
                message: "No restaurant found for this owner"
            });
        }

        const restaurantId = restaurants[0].id;

        await db.query(
            `UPDATE restaurants
             SET is_open = ?
             WHERE id = ?`,
            [isOpen, restaurantId]
        );

        res.json({
            status: "success",
            message: isOpen
                ? "Restaurant is now open"
                : "Restaurant is now closed",
            isOpen: isOpen
        });

    } catch (error) {
        console.error("Update restaurant status error:", error);

        res.status(500).json({
            status: "error",
            message: "Failed to update restaurant status"
        });
    }
});
// Add menu item
router.post("/menu", authenticateToken, async (req, res) => {
    try {
        if (req.user.role !== "restaurant_owner") {
            return res.status(403).json({
                status: "error",
                message: "Restaurant owner access required"
            });
        }

        const {
            name,
            description,
            price,
            category,
            isVeg,
            isAvailable
        } = req.body;

        if (!name || price === undefined) {
            return res.status(400).json({
                status: "error",
                message: "Food name and price are required"
            });
        }

        const [restaurants] = await db.query(
            `SELECT id
             FROM restaurants
             WHERE owner_id = ?`,
            [req.user.id]
        );

        if (restaurants.length === 0) {
            return res.status(404).json({
                status: "error",
                message: "No restaurant found for this owner"
            });
        }

        const restaurantId = restaurants[0].id;

        await db.query(
            `INSERT INTO menu_items
            (
                restaurant_id,
                name,
                description,
                price,
                category,
                is_veg,
                is_available
            )
            VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [
                restaurantId,
                name,
                description || "",
                Number(price),
                category || "",
                isVeg !== false,
                isAvailable !== false
            ]
        );

        res.status(201).json({
            status: "success",
            message: "Menu item added successfully"
        });

    } catch (error) {
        console.error("Add menu item error:", error);

        res.status(500).json({
            status: "error",
            message: "Failed to add menu item"
        });
    }
});


// Update menu item
router.put("/menu/:id", authenticateToken, async (req, res) => {
    try {
        if (req.user.role !== "restaurant_owner") {
            return res.status(403).json({
                status: "error",
                message: "Restaurant owner access required"
            });
        }

        const menuId = req.params.id;

        const {
            name,
            description,
            price,
            category,
            isVeg,
            isAvailable
        } = req.body;

        if (!name || price === undefined) {
            return res.status(400).json({
                status: "error",
                message: "Food name and price are required"
            });
        }

        const [restaurants] = await db.query(
            `SELECT id
             FROM restaurants
             WHERE owner_id = ?`,
            [req.user.id]
        );

        if (restaurants.length === 0) {
            return res.status(404).json({
                status: "error",
                message: "No restaurant found for this owner"
            });
        }

        const restaurantId = restaurants[0].id;

        const [result] = await db.query(
            `UPDATE menu_items
             SET
                name = ?,
                description = ?,
                price = ?,
                category = ?,
                is_veg = ?,
                is_available = ?
             WHERE id = ?
             AND restaurant_id = ?`,
            [
                name,
                description || "",
                Number(price),
                category || "",
                isVeg !== false,
                isAvailable !== false,
                menuId,
                restaurantId
            ]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                status: "error",
                message: "Menu item not found"
            });
        }

        res.json({
            status: "success",
            message: "Menu item updated successfully"
        });

    } catch (error) {
        console.error("Update menu item error:", error);

        res.status(500).json({
            status: "error",
            message: "Failed to update menu item"
        });
    }
});


// Delete menu item
router.delete("/menu/:id", authenticateToken, async (req, res) => {
    try {
        if (req.user.role !== "restaurant_owner") {
            return res.status(403).json({
                status: "error",
                message: "Restaurant owner access required"
            });
        }

        const menuId = req.params.id;

        const [restaurants] = await db.query(
            `SELECT id
             FROM restaurants
             WHERE owner_id = ?`,
            [req.user.id]
        );

        if (restaurants.length === 0) {
            return res.status(404).json({
                status: "error",
                message: "No restaurant found for this owner"
            });
        }

        const restaurantId = restaurants[0].id;

        const [result] = await db.query(
            `DELETE FROM menu_items
             WHERE id = ?
             AND restaurant_id = ?`,
            [menuId, restaurantId]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                status: "error",
                message: "Menu item not found"
            });
        }

        res.json({
            status: "success",
            message: "Menu item deleted successfully"
        });

    } catch (error) {
        console.error("Delete menu item error:", error);

        res.status(500).json({
            status: "error",
            message: "Failed to delete menu item"
        });
    }
});
module.exports = router;