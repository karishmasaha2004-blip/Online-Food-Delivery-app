/**
 * FoodExpress - Checkout Module (checkout.html)
 * Manages order review, delivery information validation, and mock order placement.
 */

document.addEventListener('DOMContentLoaded', () => {
  initCheckoutPage();
});

function initCheckoutPage() {
  const cart = CartManager.getCart();
  const totals = CartManager.getTotals();

  // If cart is empty, redirect or display empty state
  if (!cart.items || cart.items.length === 0) {
    const mainContainer = document.getElementById('checkout-container');
    if (mainContainer) {
      mainContainer.innerHTML = `
        <div style="text-align: center; padding: 4rem 1rem; background: white; border-radius: var(--radius-lg); border: 1px solid var(--border-color);">
          <div style="font-size: 3.5rem; margin-bottom: 1rem;">🛒</div>
          <h2>Your cart is empty</h2>
          <p style="color: var(--text-muted); margin-bottom: 1.5rem;">Add delicious food from our partner restaurants before checking out.</p>
          <a href="restaurants.html" class="btn btn-primary">Browse Restaurants</a>
        </div>
      `;
    }
    return;
  }

  // Populate Order Summary Items
  renderOrderSummary(cart, totals);

  // Pre-fill user data if logged in
  prefillUserData();

  // Handle Checkout Form Submission
  const checkoutForm = document.getElementById('checkout-form');
  if (checkoutForm) {
    checkoutForm.addEventListener('submit', handlePlaceOrder);
  }
}

function renderOrderSummary(cart, totals) {
  const itemsContainer = document.getElementById('checkout-items-list');
  const restaurantNameEl = document.getElementById('checkout-restaurant-name');

  if (restaurantNameEl) {
    restaurantNameEl.textContent = cart.restaurantName || "Selected Restaurant";
  }

  if (itemsContainer) {
    itemsContainer.innerHTML = cart.items.map(item => `
      <div style="display: flex; justify-content: space-between; align-items: center; padding: 0.75rem 0; border-bottom: 1px solid var(--border-light);">
        <div style="display: flex; align-items: center; gap: 0.5rem;">
          <span class="diet-indicator ${item.isVeg ? 'veg' : 'non-veg'}"></span>
          <span style="font-weight: 600; font-size: 0.9rem;">${item.name} <span style="color: var(--primary);">x${item.quantity}</span></span>
        </div>
        <span style="font-weight: 700; font-size: 0.9rem;">${formatCurrency(item.price * item.quantity)}</span>
      </div>
    `).join('');
  }

  // Set Totals
  const subtotalEl = document.getElementById('summary-subtotal');
  const deliveryEl = document.getElementById('summary-delivery');
  const taxEl = document.getElementById('summary-tax');
  const discountRow = document.getElementById('summary-discount-row');
  const discountEl = document.getElementById('summary-discount');
  const totalEl = document.getElementById('summary-total');

  if (subtotalEl) subtotalEl.textContent = formatCurrency(totals.subtotal);
  if (deliveryEl) deliveryEl.textContent = formatCurrency(totals.deliveryFee);
  if (taxEl) taxEl.textContent = formatCurrency(totals.tax);
  
  if (discountRow && discountEl) {
    if (totals.discount > 0) {
      discountRow.style.display = 'flex';
      discountEl.textContent = `-${formatCurrency(totals.discount)}`;
    } else {
      discountRow.style.display = 'none';
    }
  }

  if (totalEl) totalEl.textContent = formatCurrency(totals.total);
}

function prefillUserData() {
  const user = AuthManager.getCurrentUser();
  if (user) {
    const nameInput = document.getElementById('customer-name');
    const phoneInput = document.getElementById('customer-phone');
    const addressInput = document.getElementById('delivery-address');

    if (nameInput && !nameInput.value) nameInput.value = user.name;
    if (phoneInput && !phoneInput.value) phoneInput.value = user.phone || "";
    if (addressInput && !addressInput.value) addressInput.value = user.address || "";
  }
}

async function handlePlaceOrder(e) {
  e.preventDefault();

  const name = document.getElementById('customer-name').value.trim();
  const phone = document.getElementById('customer-phone').value.trim();
  const address = document.getElementById('delivery-address').value.trim();

  const paymentMethodInput =
    document.querySelector('input[name="payment_method"]:checked');

  const paymentMethod = paymentMethodInput
    ? paymentMethodInput.value
    : 'CASH_ON_DELIVERY';

  if (!name || !phone || !address) {
    showToast("Please fill in all required delivery fields.", "error");
    return;
  }

  const cart = CartManager.getCart();
  const totals = CartManager.getTotals();

  const token = AuthManager.getToken();

  if (!token) {
    showToast("Please sign in before placing an order.", "error");

    setTimeout(() => {
      window.location.href = "login.html";
    }, 1000);

    return;
  }

 const orderItems = cart.items.map(item => ({
    restaurantId: Number(cart.restaurantId),
    foodName: item.name || item.foodName,
    quantity: Number(item.quantity),
    price: Number(item.price)
}));
console.log("CART ITEMS:", cart.items);
console.log("ORDER ITEMS:", orderItems);
  try {
    const response = await fetch("http://localhost:5000/api/orders", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify({
        totalAmount: Number(totals.total),
        deliveryAddress: address,
        paymentMethod: paymentMethod,
        items: orderItems
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to place order");
    }

    CartManager.clearCart();

    showToast(
      "Order placed successfully! Redirecting to orders...",
      "success"
    );

    setTimeout(() => {
      window.location.href = `orders.html?placed=${data.orderId}`;
    }, 1000);

  } catch (error) {
    console.error("Place order error:", error);

    showToast(
      error.message || "Failed to place order",
      "error"
    );
  }
}

function saveOrderToHistory(order) {
  try {
    const raw = localStorage.getItem('foodexpress_orders');
    let orders = raw ? JSON.parse(raw) : [];
    orders.unshift(order); // Put latest on top
    localStorage.setItem('foodexpress_orders', JSON.stringify(orders));
  } catch (err) {
    console.error("Failed to save order to localStorage", err);
  }
}
