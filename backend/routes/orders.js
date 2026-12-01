const express = require("express");
const db = require("../config/database");
const authenticateToken = require("../middleware/authMiddleware");

const router = express.Router();

// PLACE ORDER
router.post("/", authenticateToken, async (req, res) => {
    const connection = await db.getConnection();

    try {
        const {
            totalAmount,
            deliveryAddress,
            paymentMethod,
            items
        } = req.body;

        if (!totalAmount || !deliveryAddress || !items || items.length === 0) {
            return res.status(400).json({
                status: "error",
                message: "Order details are required"
            });
        }

        await connection.beginTransaction();

        // Create order
        const [orderResult] = await connection.query(
            `INSERT INTO orders
            (user_id, total_amount, delivery_address, payment_method, status)
            VALUES (?, ?, ?, ?, ?)`,
            [
                req.user.id,
                totalAmount,
                deliveryAddress,
                paymentMethod || "Cash on Delivery",
                "Placed"
            ]
        );

        const orderId = orderResult.insertId;

        // Add order items
        for (const item of items) {
            console.log("BACKEND ORDER ITEM:", item);
            const subtotal = Number(item.price) * Number(item.quantity);

            await connection.query(
                `INSERT INTO order_items
                (order_id, restaurant_id, food_name, quantity, price, subtotal)
                VALUES (?, ?, ?, ?, ?, ?)`,
                [
                    orderId,
                    item.restaurantId,
                    item.foodName,
                    item.quantity,
                    item.price,
                    subtotal
                ]
            );
        }

        await connection.commit();

        res.status(201).json({
            status: "success",
            message: "Order placed successfully",
            orderId: orderId
        });

    } catch (error) {
        await connection.rollback();

        console.error("Place order error:", error);

        res.status(500).json({
            status: "error",
            message: "Failed to place order"
        });

    } finally {
        connection.release();
    }
});
// GET USER ORDERS
router.get("/", authenticateToken, async (req, res) => {
    try {
        const [orders] = await db.query(
            `SELECT
                o.id,
                o.total_amount,
                o.delivery_address,
                o.payment_method,
                o.status,
                o.created_at,
                oi.restaurant_id,
                oi.food_name,
                oi.quantity,
                oi.price,
                oi.subtotal
             FROM orders o
             LEFT JOIN order_items oi
                ON o.id = oi.order_id
             WHERE o.user_id = ?
             ORDER BY o.created_at DESC`,
            [req.user.id]
        );

        res.json({
            status: "success",
            orders: orders
        });

    } catch (error) {
        console.error("Get orders error:", error);

        res.status(500).json({
            status: "error",
            message: "Failed to fetch orders"
        });
    }
});

// GET SINGLE ORDER FOR INVOICE
router.get("/:id", authenticateToken, async (req, res) => {
    try {
        const orderId = req.params.id;

        const [orders] = await db.query(
            `SELECT
                o.id,
                o.total_amount,
                o.delivery_address,
                o.payment_method,
                o.status,
                o.created_at,
                u.name AS customer_name,
                u.email AS customer_email
             FROM orders o
             JOIN users u
                ON o.user_id = u.id
             WHERE o.id = ? AND o.user_id = ?`,
            [orderId, req.user.id]
        );

        if (orders.length === 0) {
            return res.status(404).json({
                status: "error",
                message: "Order not found"
            });
        }

        const order = orders[0];

        const [items] = await db.query(
            `SELECT
                restaurant_id,
                food_name,
                quantity,
                price,
                subtotal
             FROM order_items
             WHERE order_id = ?`,
            [orderId]
        );

        res.json({
            status: "success",
            order: {
                ...order,
                items: items
            }
        });

    } catch (error) {
        console.error("Get single order error:", error);

        res.status(500).json({
            status: "error",
            message: "Failed to fetch order"
        });
    }
});

// CANCEL ORDER
router.put("/:id/cancel", authenticateToken, async (req, res) => {
    try {
        const orderId = req.params.id;

        // Check that the order belongs to the logged-in user
        const [orders] = await db.query(
            `SELECT id, status
             FROM orders
             WHERE id = ? AND user_id = ?`,
            [orderId, req.user.id]
        );

        if (orders.length === 0) {
            return res.status(404).json({
                status: "error",
                message: "Order not found"
            });
        }

        const order = orders[0];

        // Only allow cancellation for orders that are not already completed
        if (["Delivered", "Cancelled"].includes(order.status)) {
            return res.status(400).json({
                status: "error",
                message: `Order cannot be cancelled because it is already ${order.status}`
            });
        }

        await db.query(
            `UPDATE orders
             SET status = 'Cancelled'
             WHERE id = ? AND user_id = ?`,
            [orderId, req.user.id]
        );

        res.json({
            status: "success",
            message: "Order cancelled successfully"
        });

    } catch (error) {
        console.error("Cancel order error:", error);

        res.status(500).json({
            status: "error",
            message: "Failed to cancel order"
        });
    }
});


//advanced
// ADVANCE ORDER STATUS
router.put("/:id/status", authenticateToken, async (req, res) => {
    try {
        const orderId = req.params.id;

        // Status progression
        const statusFlow = [
            "Placed",
            "Confirmed",
            "Preparing",
            "Ready",
            "Out for Delivery",
            "Delivered"
        ];

        // Check that the order belongs to the logged-in user
        const [orders] = await db.query(
            `SELECT id, status
             FROM orders
             WHERE id = ? AND user_id = ?`,
            [orderId, req.user.id]
        );

        if (orders.length === 0) {
            return res.status(404).json({
                status: "error",
                message: "Order not found"
            });
        }

        const currentStatus = orders[0].status;

        // Cannot advance cancelled orders
        if (currentStatus === "Cancelled") {
            return res.status(400).json({
                status: "error",
                message: "Cancelled orders cannot be advanced"
            });
        }

        // Already delivered
        if (currentStatus === "Delivered") {
            return res.status(400).json({
                status: "error",
                message: "Order is already delivered"
            });
        }

        const currentIndex = statusFlow.indexOf(currentStatus);

        if (currentIndex === -1) {
            return res.status(400).json({
                status: "error",
                message: "Invalid current order status"
            });
        }

        const nextStatus = statusFlow[currentIndex + 1];

        await db.query(
            `UPDATE orders
             SET status = ?
             WHERE id = ? AND user_id = ?`,
            [nextStatus, orderId, req.user.id]
        );

        res.json({
            status: "success",
            message: "Order status updated successfully",
            newStatus: nextStatus
        });

    } catch (error) {
        console.error("Advance order status error:", error);

        res.status(500).json({
            status: "error",
            message: "Failed to update order status"
        });
    }
});
module.exports = router;