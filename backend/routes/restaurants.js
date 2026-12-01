const express = require("express");

const db = require("../config/database");

const router = express.Router();


// GET ALL RESTAURANTS
router.get("/", async (req, res) => {
    try {
        const [restaurants] = await db.query(
            `SELECT
                id,
                name,
                cuisine,
                category,
                rating,
                reviews_count AS reviewsCount,
                delivery_time AS deliveryTime,
                delivery_fee AS deliveryFee,
                min_order AS minOrder,
                address,
                phone,
                image_url AS imageUrl,
                is_open AS isOpen,
                is_featured AS isFeatured,
                promo
             FROM restaurants
             ORDER BY id ASC`
        );

        res.json({
            status: "success",
            restaurants: restaurants
        });

    } catch (error) {
        console.error("Get restaurants error:", error);

        res.status(500).json({
            status: "error",
            message: "Failed to load restaurants"
        });
    }
});


// GET RESTAURANT BY ID
/*router.get("/:id", async (req, res) => {
    try {
        const [restaurants] = await db.query(
            `SELECT
                id,
                name,
                cuisine,
                category,
                rating,
                reviews_count AS reviewsCount,
                delivery_time AS deliveryTime,
                delivery_fee AS deliveryFee,
                min_order AS minOrder,
                address,
                phone,
                image_url AS imageUrl,
                is_open AS isOpen,
                is_featured AS isFeatured,
                promo
             FROM restaurants
             WHERE id = ?`,
            [req.params.id]
        );

        if (restaurants.length === 0) {
            return res.status(404).json({
                status: "error",
                message: "Restaurant not found"
            });
        }

        res.json({
            status: "success",
            restaurant: restaurants[0]
        });

    } catch (error) {
        console.error("Get restaurant error:", error);

        res.status(500).json({
            status: "error",
            message: "Failed to load restaurant"
        });
    }
});*/
router.get("/:id", async (req, res) => {
    try {
        const [restaurants] = await db.query(
            `SELECT
                id,
                name,
                cuisine,
                category,
                rating,
                reviews_count AS reviewsCount,
                delivery_time AS deliveryTime,
                delivery_fee AS deliveryFee,
                min_order AS minOrder,
                address,
                phone,
                image_url AS imageUrl,
                is_open AS isOpen,
                is_featured AS isFeatured,
                promo
             FROM restaurants
             WHERE id = ?`,
            [req.params.id]
        );

        if (restaurants.length === 0) {
            return res.status(404).json({
                status: "error",
                message: "Restaurant not found"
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
                is_veg AS isVeg,
                is_available AS isAvailable,
                is_popular AS isPopular,
                image_url AS imageUrl
             FROM menu_items
             WHERE restaurant_id = ?
             AND is_available = TRUE
             ORDER BY id ASC`,
            [restaurantId]
        );

        res.json({
            status: "success",
            restaurant: {
                ...restaurants[0],
                menu: menuItems
            }
        });

    } catch (error) {
        console.error("Get restaurant error:", error);

        res.status(500).json({
            status: "error",
            message: "Failed to load restaurant"
        });
    }
});

module.exports = router;