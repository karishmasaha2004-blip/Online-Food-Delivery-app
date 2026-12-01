const express = require("express");
const router = express.Router();

const db = require("../config/database");
const authenticateToken = require("../middleware/authMiddleware");


// =====================================================
// Helper: Get user's orders
// =====================================================

async function getUserOrders(userId) {
    const [rows] = await db.query(
        `SELECT
            o.id,
            o.total_amount,
            o.status,
            o.created_at,
            oi.food_name,
            oi.quantity,
            oi.price,
            oi.subtotal
         FROM orders o
         LEFT JOIN order_items oi
            ON o.id = oi.order_id
         WHERE o.user_id = ?
         ORDER BY o.created_at DESC`,
        [userId]
    );

    return rows;
}


// =====================================================
// Helper: Format orders
// =====================================================

function formatOrders(rows) {

    if (rows.length === 0) {
        return "No orders found.";
    }

    const orders = {};

    rows.forEach(row => {

        if (!orders[row.id]) {
            orders[row.id] = {
                id: row.id,
                total: row.total_amount,
                status: row.status,
                createdAt: row.created_at,
                items: []
            };
        }

        if (row.food_name) {
            orders[row.id].items.push(
                `${row.food_name} × ${row.quantity}`
            );
        }
    });

    return Object.values(orders)
        .map(order => {

            const items =
                order.items.length > 0
                    ? order.items.join(", ")
                    : "No items";

            return `Order #${order.id}
${items}
Total: ₹${Number(order.total).toFixed(2)}
Status: ${order.status}`;
        })
        .join("\n\n");
}


// =====================================================
// Helper: Find latest order
// =====================================================

async function getLatestOrder(userId) {

    const [rows] = await db.query(
        `SELECT
            o.id,
            o.total_amount,
            o.status,
            o.created_at,
            oi.food_name,
            oi.quantity
         FROM orders o
         LEFT JOIN order_items oi
            ON o.id = oi.order_id
         WHERE o.user_id = ?
         ORDER BY o.created_at DESC`,
        [userId]
    );

    return rows;
}


// =====================================================
// CHATBOT
// =====================================================

router.post("/", authenticateToken, async (req, res) => {

    try {

        const message = String(req.body.message || "")
            .trim()
            .toLowerCase();

        const userId = req.user.id;


        if (!message) {
            return res.json({
                status: "success",
                reply: "Please type a question."
            });
        }


        // =================================================
        // 1–7. ORDER STATUS REQUESTS
        // =================================================

        const statusRequests = [

            {
                status: "placed",
                keywords: [
                    "placed orders",
                    "my placed order",
                    "show my placed",
                    "placed order"
                ],
                title: "Placed"
            },

            {
                status: "confirmed",
                keywords: [
                    "confirmed orders",
                    "my confirmed order",
                    "show my confirmed",
                    "confirmed order"
                ],
                title: "Confirmed"
            },

            {
                status: "preparing",
                keywords: [
                    "preparing orders",
                    "my preparing order",
                    "show my preparing",
                    "preparing order"
                ],
                title: "Preparing"
            },

            {
                status: "ready",
                keywords: [
                    "ready orders",
                    "my ready order",
                    "show my ready",
                    "ready order"
                ],
                title: "Ready"
            },

            {
                status: "out for delivery",
                keywords: [
                    "out for delivery",
                    "my delivery orders",
                    "delivery orders"
                ],
                title: "Out for Delivery"
            },

            {
                status: "delivered",
                keywords: [
                    "delivered orders",
                    "my delivered order",
                    "show my delivered",
                    "delivered order"
                ],
                title: "Delivered"
            },

            {
                status: "cancelled",
                keywords: [
                    "cancelled orders",
                    "canceled orders",
                    "my cancelled order",
                    "my canceled order",
                    "show my cancelled",
                    "show my canceled",
                    "cancelled order",
                    "canceled order"
                ],
                title: "Cancelled"
            }

        ];


        for (const request of statusRequests) {

            if (
                request.keywords.some(keyword =>
                    message.includes(keyword)
                )
            ) {

                const [rows] = await db.query(
                    `SELECT
                        o.id,
                        o.total_amount,
                        o.status,
                        o.created_at,
                        oi.food_name,
                        oi.quantity
                     FROM orders o
                     LEFT JOIN order_items oi
                        ON o.id = oi.order_id
                     WHERE o.user_id = ?
                       AND LOWER(o.status) = ?
                     ORDER BY o.created_at DESC`,
                    [userId, request.status]
                );

                if (rows.length === 0) {
                    return res.json({
                        status: "success",
                        reply: `You have no ${request.title.toLowerCase()} orders.`
                    });
                }

                return res.json({
                    status: "success",
                    reply:
                        `📦 Your ${request.title} Orders:\n\n` +
                        formatOrders(rows)
                });
            }
        }


        // =================================================
        // 8–10. TRACK ORDER / STATUS / WHERE
        // =================================================

        if (
            message.includes("track my order") ||
            message.includes("track order") ||
            message.includes("order status") ||
            message.includes("my order status") ||
            message.includes("where is my order")
        ) {

            const rows = await getLatestOrder(userId);

            if (rows.length === 0) {
                return res.json({
                    status: "success",
                    reply: "You do not have any orders yet."
                });
            }

            const latest = rows[0];

            return res.json({
                status: "success",
                reply:
                    `📦 Your latest order is Order #${latest.id}.\n` +
                    `Current status: ${latest.status}`
            });
        }


        // =================================================
        // 11. HOW TO PLACE ORDER
        // =================================================

        if (
            message.includes("how do i place") ||
            message.includes("how can i place") ||
            message.includes("place an order")
        ) {

            return res.json({
                status: "success",
                reply:
                    "🛒 To place an order:\n" +
                    "1. Open Restaurants.\n" +
                    "2. Select a restaurant.\n" +
                    "3. Choose your food.\n" +
                    "4. Add items to cart.\n" +
                    "5. Open Checkout.\n" +
                    "6. Select a payment method.\n" +
                    "7. Confirm your order."
            });
        }


        // =================================================
        // 12–13. CANCEL ORDER
        // =================================================

        if (
            message.includes("cancel my order") ||
            message.includes("can i cancel") ||
            message.includes("how can i cancel") ||
            message.includes("how do i cancel")
        ) {

            return res.json({
                status: "success",
                reply:
                    "❌ You can cancel an order from My Orders if cancellation is available. Open My Orders, select the order, and choose Cancel Order."
            });
        }


        // =================================================
        // 14. RECENT ORDERS
        // =================================================

        if (
            message.includes("recent orders") ||
            message.includes("my recent order")
        ) {

            const rows = await getUserOrders(userId);

            if (rows.length === 0) {
                return res.json({
                    status: "success",
                    reply: "You do not have any orders yet."
                });
            }

            return res.json({
                status: "success",
                reply:
                    "📋 Your Recent Orders:\n\n" +
                    formatOrders(rows.slice(0, 10))
            });
        }


        // =================================================
        // 15. LAST ORDER
        // =================================================

        if (
            message.includes("last order") ||
            message.includes("what was my last")
        ) {

            const rows = await getLatestOrder(userId);

            if (rows.length === 0) {
                return res.json({
                    status: "success",
                    reply: "You do not have any orders yet."
                });
            }

            const latestId = rows[0].id;

            const latestRows =
                rows.filter(row => row.id === latestId);

            return res.json({
                status: "success",
                reply:
                    "🧾 Your Last Order:\n\n" +
                    formatOrders(latestRows)
            });
        }


        // =================================================
        // 16–20. INVOICE / BILL
        // =================================================

        // =================================================
// 16–20. INVOICE / BILL
// =================================================

// =================================================
// 16–20. INVOICE / BILL
// =================================================

if (
    message.includes("show my invoice") ||
    message.includes("where is my invoice") ||
    message.includes("get my invoice") ||
    message.includes("download my invoice") ||
    message.includes("show my bill") ||
    message.includes("my bill")
) {

    const rows = await getLatestOrder(userId);

    if (rows.length === 0) {
        return res.json({
            status: "success",
            reply:
                "You do not have any orders yet, so there is no invoice."
        });
    }

    const latestId = rows[0].id;

    return res.json({
        status: "success",
        reply:
            `🧾 Your latest invoice is for Order #${latestId}.\n\n` +
            `🔗 View Invoice:\n` +
            `http://127.0.0.1:3000/billing.html?orderId=${latestId}\n\n` +
            `Open the invoice and click "Download Invoice PDF".`
    });
}

        // =================================================
        // 21–29. PAYMENT
        // =================================================

        if (
            message.includes("payment methods") ||
            message.includes("what payment") ||
            message.includes("how can i pay") ||
            message.includes("how do i pay")
        ) {

            return res.json({
                status: "success",
                reply:
                    "💳 FoodExpress currently supports Cash on Delivery (COD), UPI and card payment options."
            });
        }


        if (
            message.includes("cod") ||
            message.includes("cash on delivery")
        ) {

            return res.json({
                status: "success",
                reply:
                    "💵 Cash on Delivery means you pay for your food when it is delivered to you."
            });
        }


        if (
            message.includes("upi")
        ) {

            return res.json({
                status: "success",
                reply:
                    "📱 UPI payment lets you pay online using a UPI ID or supported UPI app during checkout."
            });
        }


        if (
            message.includes("card payment") ||
            message.includes("pay by card") ||
            message.includes("credit card") ||
            message.includes("debit card") ||
            message.includes("card available")
        ) {

            return res.json({
                status: "success",
                reply:
                    "💳 Card payment is available as an online payment option during checkout."
            });
        }


        if (
            message.includes("online payment")
        ) {

            return res.json({
                status: "success",
                reply:
                    "💳 Yes. FoodExpress supports online payment options such as UPI and card payment."
            });
        }


        // =================================================
        // 30–35. DELIVERY
        // =================================================

        if (
            message.includes("delivery time") ||
            message.includes("how long will delivery") ||
            message.includes("when will my order arrive")
        ) {

            return res.json({
                status: "success",
                reply:
                    "🛵 Delivery time depends on the restaurant. You can see the estimated delivery time on the restaurant page."
            });
        }


        if (
            message.includes("delivery fee") ||
            message.includes("delivery charge") ||
            message.includes("how much is delivery")
        ) {

            return res.json({
                status: "success",
                reply:
                    "🛵 Delivery fees depend on the restaurant. The delivery charge is shown in your cart and checkout."
            });
        }


        if (
            message.includes("how does delivery work") ||
            message.includes("delivery process")
        ) {

            return res.json({
                status: "success",
                reply:
                    "🛵 After you place an order, the restaurant confirms and prepares it. Then it is sent for delivery to your address."
            });
        }


        // =================================================
        // 36–41. CART
        // =================================================

        if (
            message.includes("add food") ||
            message.includes("add to cart") ||
            message.includes("how do i add")
        ) {

            return res.json({
                status: "success",
                reply:
                    "🛒 Open a restaurant, choose a food item and click Add to Cart."
            });
        }


        if (
            message.includes("remove food") ||
            message.includes("remove from cart")
        ) {

            return res.json({
                status: "success",
                reply:
                    "🛒 Open your cart and use the Remove option beside the food item."
            });
        }


        if (
            message.includes("change quantity") ||
            message.includes("increase quantity") ||
            message.includes("decrease quantity")
        ) {

            return res.json({
                status: "success",
                reply:
                    "🛒 Open your cart and use the + or − buttons to change the quantity."
            });
        }


        if (
            message.includes("view my cart") ||
            message.includes("open my cart") ||
            message === "cart"
        ) {

            return res.json({
                status: "success",
                reply:
                    "🛒 You can view your cart by clicking the Cart option on the website."
            });
        }


        if (
            message.includes("clear my cart") ||
            message.includes("empty my cart")
        ) {

            return res.json({
                status: "success",
                reply:
                    "🛒 Open your cart and use the Clear Cart option to remove all items."
            });
        }


        if (
            message.includes("can't add") ||
            message.includes("cannot add") ||
            message.includes("cant add")
        ) {

            return res.json({
                status: "success",
                reply:
                    "🛒 You can only have items from one restaurant in the cart at a time. Clear the cart or complete the current order before adding food from another restaurant."
            });
        }


        // =================================================
        // 42–47. OFFERS / PROMO
        // =================================================

        // =================================================
// 42–47. OFFERS / PROMO
// =================================================

// Specific FoodExpress promo code
if (
    message.includes("foodexpress promo code") ||
    message.includes("foodexpress20") ||
    message.includes("foodexpress 20")
) {

    return res.json({
        status: "success",
        reply:
            "🎟️ The FoodExpress promo code is FOODEXPRESS20. It gives a 20% discount when the code is accepted."
    });
}


// How to use promo code
if (
    message.includes("how do i use a promo") ||
    message.includes("how can i use a promo") ||
    message.includes("promo code")
) {

    return res.json({
        status: "success",
        reply:
            "🎟️ Enter your promo code in the promo code section of the cart or checkout and click Apply."
    });
}


// How much discount
if (
    message.includes("how much discount") ||
    message.includes("how much do i get")
) {

    return res.json({
        status: "success",
        reply:
            "🎟️ FOODEXPRESS20 gives a 20% discount when the promo code is accepted."
    });
}


// General offers / discounts
if (
    message.includes("offers") ||
    message.includes("discounts") ||
    message.includes("discount")
) {

    return res.json({
        status: "success",
        reply:
            "🎟️ FoodExpress offers may appear on the homepage, restaurant pages and checkout. Check the Offers section for current promotions."
    });
}

        // =================================================
        // 48–54. PROFILE / ACCOUNT
        // =================================================

        if (
            message.includes("update my profile") ||
            message.includes("how do i update my profile")
        ) {

            return res.json({
                status: "success",
                reply:
                    "👤 Open your Profile page to view and update your account information."
            });
        }


        if (
            message.includes("change my address") ||
            message.includes("update my address")
        ) {

            return res.json({
                status: "success",
                reply:
                    "📍 Open your Profile page and update your delivery address."
            });
        }


        if (
            message.includes("change my phone") ||
            message.includes("change phone number") ||
            message.includes("update phone")
        ) {

            return res.json({
                status: "success",
                reply:
                    "📱 Open your Profile page to update your phone number."
            });
        }


        if (
            message.includes("change my email") ||
            message.includes("change email") ||
            message.includes("update email")
        ) {

            return res.json({
                status: "success",
                reply:
                    "📧 Open your Profile page to update your email address."
            });
        }


        if (
            message.includes("how do i register") ||
            message.includes("how can i register") ||
            message.includes("create account")
        ) {

            return res.json({
                status: "success",
                reply:
                    "👤 Click Register, enter your details and create your FoodExpress account."
            });
        }


        if (
            message.includes("how do i login") ||
            message.includes("how can i login") ||
            message.includes("how do i log in")
        ) {

            return res.json({
                status: "success",
                reply:
                    "🔐 Open the Login page, enter your email and password, then click Login."
            });
        }


        if (
            message.includes("how do i logout") ||
            message.includes("how can i logout") ||
            message.includes("log out")
        ) {

            return res.json({
                status: "success",
                reply:
                    "🔐 Open your account menu and select Logout."
            });
        }


        // =================================================
        // 55–60. RESTAURANTS / FOOD
        // =================================================

        if (
            message.includes("find a restaurant") ||
            message.includes("search restaurant") ||
            message.includes("find restaurant")
        ) {

            return res.json({
                status: "success",
                reply:
                    "🍔 Open the Restaurants page and use the search bar or category filters to find a restaurant."
            });
        }


        if (
            message.includes("search for food") ||
            message.includes("find food")
        ) {

            return res.json({
                status: "success",
                reply:
                    "🍔 Open the Restaurants page and search or browse restaurants to find food."
            });
        }


        // Pizza
        if (message.includes("pizza")) {

            return res.json({
                status: "success",
                reply:
                    "🍕 Search for pizza on the Restaurants page or browse restaurants that serve pizza."
            });
        }


        // Burgers
        if (
            message.includes("burger") ||
            message.includes("burgers")
        ) {

            return res.json({
                status: "success",
                reply:
                    "🍔 Search for burgers on the Restaurants page or browse restaurants that serve burgers."
            });
        }


        // Biryani
        if (
            message.includes("biryani")
        ) {

            return res.json({
                status: "success",
                reply:
                    "🍚 Search for biryani on the Restaurants page or browse restaurants serving biryani."
            });
        }


        if (
            message.includes("restaurant menu") ||
            message.includes("view a restaurant") ||
            message.includes("view restaurant menu") ||
            message.includes("restaurant's menu")
        ) {

            return res.json({
                status: "success",
                reply:
                    "📋 Open the Restaurants page, select a restaurant and click View Menu to see its food items."
            });
        }


        // =================================================
        // 61–63. GREETINGS
        // =================================================

        if (
            message === "hello" ||
            message === "hi" ||
            message === "hey" ||
            message.startsWith("hello ") ||
            message.startsWith("hi ") ||
            message.startsWith("hey ")
        ) {

            return res.json({
                status: "success",
                reply:
                    "Hello! 👋 Welcome to FoodExpress. How can I help you?"
            });
        }


        // =================================================
        // 64. WHAT CAN YOU DO?
        // =================================================

        if (
            message.includes("what can you do") ||
            message === "help me"
        ) {

            return res.json({
                status: "success",
                reply:
                    "🤖 I can help with orders, order status, invoices, payments, delivery, cart, offers, profile, restaurants and food."
            });
        }


        // =================================================
        // 65. HELP
        // =================================================

        if (
            message.includes("help")
        ) {

            return res.json({
                status: "success",
                reply:
                    "🤖 I can help you with orders, payments, delivery, cart, offers, profile, restaurants and invoices. Try asking: 'Show my orders' or 'Where is my order?'"
            });
        }


        // =================================================
        // 66–67. THANK YOU
        // =================================================

        if (
            message === "thank you" ||
            message === "thanks" ||
            message.includes("thank you") ||
            message.includes("thanks")
        ) {

            return res.json({
                status: "success",
                reply:
                    "You're welcome! 😊 I'm happy to help."
            });
        }


        // =================================================
        // DEFAULT RESPONSE
        // =================================================

        return res.json({
            status: "success",
            reply:
                "🤖 Sorry, I didn't understand that. You can ask me about orders, invoices, payments, delivery, cart, offers, profile, restaurants or food."
        });


    } catch (error) {

        console.error("Chatbot error:", error);

        return res.status(500).json({
            status: "error",
            message: "Chatbot request failed"
        });
    }
});


module.exports = router;