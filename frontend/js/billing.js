const BILLING_API_BASE_URL = "http://localhost:5000/api";

let currentOrder = null;

function getOrderId() {
    const params = new URLSearchParams(window.location.search);
    return params.get("orderId");
}

function money(amount) {
    return "₹" + Number(amount || 0).toFixed(2);
}

async function loadInvoice() {
    const orderId = getOrderId();

    if (!orderId) {
        document.getElementById("loading").textContent =
            "No order ID found.";
        return;
    }

    const token = localStorage.getItem("foodexpress_token");

    if (!token) {
        document.getElementById("loading").textContent =
            "Please login to view this invoice.";
        return;
    }

    try {
        const response = await fetch(
            `${BILLING_API_BASE_URL}/orders/${orderId}`,
            {
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Failed to load invoice");
        }

        currentOrder = data.order || data;

        displayInvoice(currentOrder);

    } catch (error) {
        console.error("Invoice error:", error);

        document.getElementById("loading").textContent =
            "Unable to load invoice.";
    }
}

function displayInvoice(order) {

    document.getElementById("loading").style.display = "none";
    document.getElementById("invoice-content").style.display = "block";

    document.getElementById("invoice-order-id").textContent =
        `Order #${order.id}`;

    document.getElementById("invoice-date").textContent =
        new Date(order.created_at || order.createdAt).toLocaleString();

    document.getElementById("customer-name").textContent =
        order.customer_name || order.name || "Customer";

    document.getElementById("customer-email").textContent =
        order.customer_email || order.email || "-";

    document.getElementById("delivery-address").textContent =
        order.delivery_address || order.deliveryAddress || "-";

    document.getElementById("restaurant-name").textContent =
        order.restaurant_name ||
        order.restaurantName ||
        "FoodExpress Restaurant";

    document.getElementById("payment-method").textContent =
        order.payment_method ||
        order.paymentMethod ||
        "-";

    document.getElementById("order-status").textContent =
        order.status || "Placed";

    const items = order.items || [];

    const itemsContainer = document.getElementById("invoice-items");

    itemsContainer.innerHTML = "";

    let subtotal = 0;

    items.forEach(item => {

        const quantity = Number(item.quantity || 0);
        const price = Number(item.price || 0);

        const itemSubtotal =
            Number(item.subtotal || (price * quantity));

        subtotal += itemSubtotal;

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${item.food_name || item.foodName || "Food Item"}</td>
            <td>${quantity}</td>
            <td>${money(price)}</td>
            <td>${money(itemSubtotal)}</td>
        `;

        itemsContainer.appendChild(row);
    });

    const totalAmount = Number(
        order.total_amount ||
        order.totalAmount ||
        0
    );

    const deliveryFee = Number(
        order.delivery_fee ||
        order.deliveryFee ||
        0
    );

    const tax = Number(order.tax || 0);

    const discount = Number(order.discount || 0);

    document.getElementById("subtotal").textContent =
        money(subtotal);

    document.getElementById("delivery-fee").textContent =
        money(deliveryFee);

    document.getElementById("tax").textContent =
        money(tax);

    document.getElementById("discount").textContent =
        money(discount);

    document.getElementById("total").textContent =
        money(totalAmount);
}

function downloadInvoice() {
    window.print();
}

document.addEventListener("DOMContentLoaded", loadInvoice);