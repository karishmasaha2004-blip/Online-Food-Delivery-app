/**
 * FoodExpress - Orders Management & Tracking Module
 * Loads real user orders from MySQL backend.
 */

const ORDER_STATUSES = [
  'PLACED',
  'CONFIRMED',
  'PREPARING',
  'READY',
  'OUT_FOR_DELIVERY',
  'DELIVERED'
];

const ORDERS_API_URL = "http://localhost:5000/api/orders";

document.addEventListener('DOMContentLoaded', async () => {
  await initOrdersPage();
});

async function initOrdersPage() {
  await loadOrdersFromBackend();

  // Check if newly placed order from query
  const placedId = getUrlParam('placed');

  if (placedId) {
    const banner = document.getElementById('new-order-banner');

    if (banner) {
      banner.style.display = 'block';

      const idEl = document.getElementById('new-order-id-display');

      if (idEl) {
        idEl.textContent = placedId;
      }
    }
  }
}

/* ================================
   LOAD ORDERS FROM BACKEND
================================ */

async function loadOrdersFromBackend() {
  const container = document.getElementById('orders-container');

  if (!container) return;

  const token = AuthManager.getToken();

  if (!token) {
    container.innerHTML = `
      <div style="text-align: center; padding: 4rem 1rem; background: white; border-radius: var(--radius-lg); border: 1px solid var(--border-color);">
        <div style="font-size: 3.5rem; margin-bottom: 1rem;">🔐</div>
        <h2>Please sign in</h2>
        <p style="color: var(--text-muted); margin-bottom: 1.5rem;">
          Sign in to view your order history.
        </p>
        <a href="login.html" class="btn btn-primary">Sign In</a>
      </div>
    `;

    return;
  }

  try {
    container.innerHTML = `
      <div style="text-align: center; padding: 3rem;">
        <div style="font-size: 2rem;">⏳</div>
        <p>Loading your orders...</p>
      </div>
    `;

    const response = await fetch(ORDERS_API_URL, {
      method: "GET",
      headers: {
        "Authorization": `Bearer ${token}`
      }
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to load orders");
    }

    const orders = convertBackendOrders(data.orders || []);

    renderOrdersList(orders);

  } catch (error) {
    console.error("Load orders error:", error);

    container.innerHTML = `
      <div style="text-align: center; padding: 4rem 1rem; background: white; border-radius: var(--radius-lg); border: 1px solid var(--border-color);">
        <div style="font-size: 3.5rem; margin-bottom: 1rem;">⚠️</div>
        <h2>Could not load orders</h2>
        <p style="color: var(--text-muted); margin-bottom: 1.5rem;">
          ${error.message}
        </p>
        <button class="btn btn-primary" onclick="loadOrdersFromBackend()">
          Try Again
        </button>
      </div>
    `;
  }
}

/* ================================
   CONVERT MYSQL DATA
================================ */

function convertBackendOrders(rows) {
  const groupedOrders = {};

  rows.forEach(row => {
    const orderId = row.id;

    if (!groupedOrders[orderId]) {
      groupedOrders[orderId] = {
        id: orderId,

        restaurantId: Number(row.restaurant_id),

        restaurantName: getRestaurantName(
          Number(row.restaurant_id)
        ),

        status: normalizeStatus(row.status),

        createdAt: row.created_at,

        items: [],

        totals: {
          subtotal: 0,
          deliveryFee: 0,
          tax: 0,
          discount: 0,
          total: Number(row.total_amount)
        },

        customer: {
          address: row.delivery_address
        },

        payment: {
          method: row.payment_method,
          status: row.payment_method === "CASH_ON_DELIVERY"
            ? "PENDING (COD)"
            : "PAID"
        }
      };
    }

    // Add order item
    if (row.food_name) {
      const item = {
        id: row.order_item_id || row.food_name,
        name: row.food_name,
        price: Number(row.price),
        quantity: Number(row.quantity)
      };

      groupedOrders[orderId].items.push(item);

      groupedOrders[orderId].totals.subtotal += Number(row.subtotal);
    }
  });

  return Object.values(groupedOrders);
}

/* ================================
   RESTAURANT NAME
================================ */

function getRestaurantName(restaurantId) {
  try {
    const restaurant = getRestaurantById(restaurantId);

    if (restaurant) {
      return restaurant.name;
    }
  } catch (error) {
    console.warn("Could not get restaurant name:", error);
  }

  return `Restaurant #${restaurantId}`;
}

/* ================================
   STATUS CONVERSION
================================ */

function normalizeStatus(status) {
  if (!status) {
    return "PLACED";
  }

  return status.toString().toUpperCase().replace(/ /g, "_");
}

/* ================================
   RENDER ORDERS
================================ */

function renderOrdersList(orders) {
  const container = document.getElementById('orders-container');

  if (!container) return;

  if (orders.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; padding: 4rem 1rem; background: white; border-radius: var(--radius-lg); border: 1px solid var(--border-color);">
        <div style="font-size: 3.5rem; margin-bottom: 1rem;">📦</div>
        <h2>No orders placed yet</h2>
        <p style="color: var(--text-muted); margin-bottom: 1.5rem;">
          Explore top rated dishes from our local food partners!
        </p>
        <a href="restaurants.html" class="btn btn-primary">Find Food</a>
      </div>
    `;

    return;
  }

  container.innerHTML = orders
    .map(order => createOrderCardHtml(order))
    .join('');
}

/* ================================
   ORDER CARD
================================ */

function createOrderCardHtml(order) {

  const dateFormatted = new Date(order.createdAt).toLocaleDateString(
    undefined,
    {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }
  );

  const statusIndex = ORDER_STATUSES.indexOf(order.status);

  const isCancelled = order.status === 'CANCELLED';

  /* Stepper */

  let stepperHtml = '';

  if (isCancelled) {

    stepperHtml = `
      <div style="background: var(--danger-light); color: var(--danger); padding: 0.75rem 1rem; border-radius: var(--radius-md); font-weight: 600; text-align: center; margin: 1rem 0;">
        ❌ This order was cancelled
      </div>
    `;

  } else {

    stepperHtml = `
      <div class="order-progress-stepper" style="margin: 1.5rem 0; overflow-x: auto; padding-bottom: 0.5rem;">
        <div style="display: flex; align-items: center; justify-content: space-between; min-width: 500px; position: relative;">

          <div style="position: absolute; top: 15px; left: 20px; right: 20px; height: 3px; background: #e2e8f0; z-index: 1;"></div>

          ${ORDER_STATUSES.map((step, idx) => {

            const isCompleted = idx <= statusIndex;
            const isCurrent = idx === statusIndex;

            return `
              <div style="display: flex; flex-direction: column; align-items: center; position: relative; z-index: 2;">

                <div style="
                  width: 32px;
                  height: 32px;
                  border-radius: 50%;
                  background: ${isCompleted ? 'var(--primary)' : '#ffffff'};
                  color: ${isCompleted ? '#ffffff' : 'var(--text-muted)'};
                  border: 2px solid ${isCompleted ? 'var(--primary)' : '#cbd5e1'};
                  display: flex;
                  align-items: center;
                  justify-content: center;
                  font-size: 0.75rem;
                  font-weight: 700;
                  box-shadow: ${isCurrent ? '0 0 0 4px rgba(255, 77, 21, 0.2)' : 'none'};
                ">
                  ${isCompleted ? '✓' : idx + 1}
                </div>

                <span style="
                  font-size: 0.68rem;
                  margin-top: 0.4rem;
                  font-weight: ${isCurrent ? '700' : '600'};
                  color: ${isCurrent ? 'var(--primary)' : 'var(--text-muted)'};
                  text-align: center;
                  text-transform: capitalize;
                ">
                  ${step.toLowerCase().replace(/_/g, ' ')}
                </span>

              </div>
            `;

          }).join('')}

        </div>
      </div>
    `;
  }

  /* Buttons */

  let actionButtons = '';

  if (order.status === 'PLACED') {
    actionButtons += `
      <button
        class="btn btn-outline btn-sm"
        onclick="cancelOrder('${order.id}')"
        style="color: var(--danger); border-color: var(--danger);"
      >
        Cancel Order
      </button>
    `;
  }

  if (!isCancelled && order.status !== 'DELIVERED') {
    actionButtons += `
      <button
        class="btn btn-secondary btn-sm"
        onclick="advanceOrderStatus('${order.id}')"
        title="Test moving order to next status"
      >
        ⏩ Advance Status (Demo)
      </button>
    `;
  }

  /*actionButtons += `
    <button
      class="btn btn-primary btn-sm"
      onclick="reorderItems('${order.id}')"
    >
      🔄 Reorder
    </button>
  `;*/
    actionButtons += `
    <button
      class="btn btn-primary btn-sm"
      onclick="reorderItems('${order.id}')"
    >
      🔄 Reorder
    </button>

    <button
      class="btn btn-secondary btn-sm"
      onclick="viewInvoice('${order.id}')"
    >
      🧾 View Invoice
    </button>
  `;

  return `
    <div
      class="order-card"
      style="
        background: white;
        border: 1px solid var(--border-color);
        border-radius: var(--radius-lg);
        padding: 1.5rem;
        margin-bottom: 1.5rem;
        box-shadow: var(--shadow-sm);
      "
    >

      <div style="
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        flex-wrap: wrap;
        gap: 0.5rem;
        border-bottom: 1px solid var(--border-light);
        padding-bottom: 1rem;
      ">

        <div>

          <div style="display: flex; align-items: center; gap: 0.5rem;">

            <h3 style="font-size: 1.15rem; font-weight: 800;">
              ${order.restaurantName}
            </h3>

            <span class="badge ${getStatusBadgeClass(order.status)}">
              ${order.status.replace(/_/g, ' ')}
            </span>

          </div>

          <p style="
            font-size: 0.8rem;
            color: var(--text-muted);
            margin-top: 0.2rem;
          ">
            Order ID:
            <strong>#${order.id}</strong>
            • Placed on ${dateFormatted}
          </p>

        </div>

        <div style="text-align: right;">

          <div style="
            font-size: 1.25rem;
            font-weight: 800;
            color: var(--text-main);
          ">
            ${formatCurrency(order.totals.total)}
          </div>

          <span style="
            font-size: 0.75rem;
            color: var(--text-muted);
          ">
            ${order.items.length} items
          </span>

        </div>

      </div>

      ${stepperHtml}

      <!-- Items -->

      <div style="
        background: var(--bg-main);
        border-radius: var(--radius-md);
        padding: 1rem;
        margin: 1rem 0;
      ">

        <h4 style="
          font-size: 0.8rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-muted);
          margin-bottom: 0.5rem;
        ">
          Items in this order:
        </h4>

        <div style="
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
        ">

          ${order.items.map(item => `
            <div style="
              display: flex;
              justify-content: space-between;
              font-size: 0.85rem;
            ">

              <span>
                <strong style="color: var(--primary);">
                  x${item.quantity}
                </strong>
                ${item.name}
              </span>

              <span style="font-weight: 600;">
                ${formatCurrency(item.price * item.quantity)}
              </span>

            </div>
          `).join('')}

        </div>

      </div>

      <!-- Bottom -->

      <div style="
        display: flex;
        justify-content: space-between;
        align-items: center;
        flex-wrap: wrap;
        gap: 1rem;
        padding-top: 0.5rem;
      ">

        <div style="
          font-size: 0.8rem;
          color: var(--text-muted);
        ">
          📍
          <strong>Delivery:</strong>
          ${order.customer ? order.customer.address : 'Standard Address'}
        </div>

        <div style="
          display: flex;
          gap: 0.5rem;
          flex-wrap: wrap;
        ">
          ${actionButtons}
        </div>

      </div>

    </div>
  `;
}

/* ================================
   STATUS BADGE
================================ */

function getStatusBadgeClass(status) {

  switch (status) {

    case 'PLACED':
      return 'badge-info';

    case 'CONFIRMED':
    case 'PREPARING':
    case 'READY':
      return 'badge-warning';

    case 'OUT_FOR_DELIVERY':
      return 'badge-primary';

    case 'DELIVERED':
      return 'badge-success';

    case 'CANCELLED':
      return 'badge-danger';

    default:
      return 'badge-secondary';
  }
}

/* ================================
   DEMO STATUS
================================ */

async function advanceOrderStatus(orderId) {
  const token = AuthManager.getToken();

  if (!token) {
    showToast("Please sign in again.", "warning");
    return;
  }

  try {
    const response = await fetch(
      `${ORDERS_API_URL}/${orderId}/status`,
      {
        method: "PUT",
        headers: {
          "Authorization": `Bearer ${token}`
        }
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.message || "Failed to update order status"
      );
    }

    showToast(
      `Order status updated to ${data.newStatus}.`,
      "success"
    );

    // Reload orders to show the new status
    await loadOrdersFromBackend();

  } catch (error) {
    console.error("Advance order status error:", error);

    showToast(
      error.message || "Failed to update order status.",
      "error"
    );
  }
}
/* ================================
   CANCEL ORDER
================================ */

async function cancelOrder(orderId) {
  const confirmed = confirm(
    "Are you sure you want to cancel this order?"
  );

  if (!confirmed) {
    return;
  }

  const token = AuthManager.getToken();

  if (!token) {
    showToast("Please sign in again.", "warning");
    return;
  }

  try {
    const response = await fetch(
      `${ORDERS_API_URL}/${orderId}/cancel`,
      {
        method: "PUT",
        headers: {
          "Authorization": `Bearer ${token}`
        }
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.message || "Failed to cancel order"
      );
    }

    showToast(
      "Order cancelled successfully.",
      "success"
    );

    // Reload orders to show CANCELLED status
    await loadOrdersFromBackend();

  } catch (error) {
    console.error("Cancel order error:", error);

    showToast(
      error.message || "Failed to cancel order.",
      "error"
    );
  }
}

/* ================================
   REORDER
================================ */

/* ================================
   REORDER
================================ */
async function reorderItems(orderId) {
  const token = AuthManager.getToken();

  if (!token) {
    showToast("Please sign in again.", "warning");
    return;
  }

  try {
    // Get all orders from backend
    const response = await fetch(ORDERS_API_URL, {
      method: "GET",
      headers: {
        "Authorization": `Bearer ${token}`
      }
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to load order");
    }

    const orders = convertBackendOrders(data.orders || []);

    const order = orders.find(
      item => Number(item.id) === Number(orderId)
    );

    if (!order) {
      throw new Error("Order not found.");
    }

    if (!order.items || order.items.length === 0) {
      showToast("This order has no items to reorder.", "warning");
      return;
    }

    // Get restaurant directly from backend
    const restaurantResponse = await fetch(
      `http://localhost:5000/api/restaurants/${order.restaurantId}`
    );

    const restaurantData = await restaurantResponse.json();

    if (!restaurantResponse.ok) {
      throw new Error(
        restaurantData.message || "Restaurant could not be found."
      );
    }

    const restaurant = restaurantData.restaurant;

    if (!restaurant) {
      throw new Error("Restaurant information could not be found.");
    }

    const currentCart = CartManager.getCart();

    // Check if cart contains another restaurant
    if (
      currentCart.items.length > 0 &&
      currentCart.restaurantId &&
      Number(currentCart.restaurantId) !== Number(order.restaurantId)
    ) {
      const confirmed = confirm(
        `Your cart contains items from "${currentCart.restaurantName}".\n\n` +
        `Do you want to clear your cart and reorder from "${restaurant.name}"?`
      );

      if (!confirmed) {
        return;
      }
    }

    // Create a fresh cart
    const newCart = {
      restaurantId: Number(restaurant.id),
      restaurantName: restaurant.name,
      deliveryFee: Number(restaurant.deliveryFee) || 0,
      items: [],
      promoCode: null,
      discountPercent: 0
    };

    // Add the original order items
    order.items.forEach(orderItem => {
      newCart.items.push({
        id: orderItem.id,
        name: orderItem.name,
        price: Number(orderItem.price),
        imageUrl: "",
        isVeg: true,
        quantity: Number(orderItem.quantity)
      });
    });

    // Save reordered items
    CartManager.saveCart(newCart);

    showToast(
      "Items added to your cart. Redirecting...",
      "success"
    );

    setTimeout(() => {
      window.location.href = "cart.html";
    }, 800);

  } catch (error) {
    console.error("Reorder error:", error);

    showToast(
      error.message || "Failed to reorder items.",
      "error"
    );
  }
}
function viewInvoice(orderId) {
  window.location.href = `billing.html?orderId=${orderId}`;
}