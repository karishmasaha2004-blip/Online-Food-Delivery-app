/**
 * FoodExpress - Cart Management Module
 * Synchronizes cart items with localStorage and dispatches state change events.
 */

const CART_STORAGE_KEY = 'foodexpress_cart';

const CartManager = {
  getCart() {
    try {
      const data = localStorage.getItem(CART_STORAGE_KEY);
      if (data) {
        return JSON.parse(data);
      }
    } catch (e) {
      console.error("Failed to read cart from localStorage", e);
    }
    return {
      restaurantId: null,
      restaurantName: null,
      deliveryFee: 0,
      items: [],
      promoCode: null,
      discountPercent: 0
    };
  },

  saveCart(cart) {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
      window.dispatchEvent(new CustomEvent('cartUpdated', { detail: cart }));
      this.updateCartBadge();
    } catch (e) {
      console.error("Failed to write cart to localStorage", e);
    }
  },

  addToCart(item, restaurant) {
    const cart = this.getCart();

    // Check if cart belongs to another restaurant
    if (cart.restaurantId && cart.items.length > 0 && cart.restaurantId !== restaurant.id) {
      const confirmReset = window.confirm(
        `Your cart already contains items from "${cart.restaurantName}". Would you like to clear your current cart and start a new order with "${restaurant.name}"?`
      );
      if (!confirmReset) {
        return false;
      }
      cart.items = [];
    }

    cart.restaurantId = restaurant.id;
    cart.restaurantName = restaurant.name;
    cart.deliveryFee = typeof restaurant.deliveryFee === 'number' ? restaurant.deliveryFee : 2.99;

    const existingIndex = cart.items.findIndex(i => i.id === item.id);
    if (existingIndex > -1) {
      cart.items[existingIndex].quantity += 1;
    } else {
      cart.items.push({
        id: item.id,
        name: item.name,
        price: item.price,
        imageUrl: item.imageUrl,
        isVeg: item.isVeg,
        quantity: 1
      });
    }

    this.saveCart(cart);
    if (typeof showToast === 'function') {
      showToast(`Added "${item.name}" to your cart`, 'success');
    }
    return true;
  },

  updateQuantity(itemId, change) {
    const cart = this.getCart();
    const itemIndex = cart.items.findIndex(i => i.id === itemId);

    if (itemIndex > -1) {
      cart.items[itemIndex].quantity += change;
      if (cart.items[itemIndex].quantity <= 0) {
        const removedName = cart.items[itemIndex].name;
        cart.items.splice(itemIndex, 1);
        if (typeof showToast === 'function') {
          showToast(`Removed "${removedName}" from cart`, 'info');
        }
      }
    }

    if (cart.items.length === 0) {
      cart.restaurantId = null;
      cart.restaurantName = null;
      cart.deliveryFee = 0;
      cart.promoCode = null;
      cart.discountPercent = 0;
    }

    this.saveCart(cart);
    return cart;
  },

  removeFromCart(itemId) {
    const cart = this.getCart();
    const itemIndex = cart.items.findIndex(i => i.id === itemId);
    if (itemIndex > -1) {
      const removedName = cart.items[itemIndex].name;
      cart.items.splice(itemIndex, 1);
      if (typeof showToast === 'function') {
        showToast(`Removed "${removedName}"`, 'info');
      }
    }

    if (cart.items.length === 0) {
      cart.restaurantId = null;
      cart.restaurantName = null;
      cart.deliveryFee = 0;
    }

    this.saveCart(cart);
    return cart;
  },

  applyPromo(code) {
    const cart = this.getCart();
    const cleanCode = (code || '').trim().toUpperCase();

    if (cleanCode === 'FOODEXPRESS20' || cleanCode === 'DISCOUNT20') {
      cart.promoCode = cleanCode;
      cart.discountPercent = 20;
      this.saveCart(cart);
      if (typeof showToast === 'function') {
        showToast("Coupon applied! 20% discount added.", "success");
      }
      return { success: true, message: "20% discount applied!" };
    } else if (cleanCode === 'WELCOME10') {
      cart.promoCode = cleanCode;
      cart.discountPercent = 10;
      this.saveCart(cart);
      if (typeof showToast === 'function') {
        showToast("Coupon applied! 10% discount added.", "success");
      }
      return { success: true, message: "10% discount applied!" };
    } else {
      return { success: false, message: "Invalid coupon code. Try 'FOODEXPRESS20'." };
    }
  },

  removePromo() {
    const cart = this.getCart();
    cart.promoCode = null;
    cart.discountPercent = 0;
    this.saveCart(cart);
    if (typeof showToast === 'function') {
      showToast("Coupon removed.", "info");
    }
  },

  clearCart() {
    localStorage.removeItem(CART_STORAGE_KEY);
    window.dispatchEvent(new CustomEvent('cartUpdated', { detail: null }));
    this.updateCartBadge();
  },

  getCartCount() {
    const cart = this.getCart();
    return cart.items.reduce((sum, item) => sum + item.quantity, 0);
  },

  getItemQuantity(itemId) {
    const cart = this.getCart();
    const item = cart.items.find(i => i.id === itemId);
    return item ? item.quantity : 0;
  },

  getTotals() {
    const cart = this.getCart();
    const subtotal = cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const deliveryFee = cart.items.length > 0 ? (cart.deliveryFee || 2.99) : 0;
    const tax = subtotal > 0 ? subtotal * 0.05 : 0; // 5% platform tax
    const discount = (cart.discountPercent > 0) ? (subtotal * (cart.discountPercent / 100)) : 0;
    const total = Math.max(0, subtotal + deliveryFee + tax - discount);

    return {
      subtotal: parseFloat(subtotal.toFixed(2)),
      deliveryFee: parseFloat(deliveryFee.toFixed(2)),
      tax: parseFloat(tax.toFixed(2)),
      discount: parseFloat(discount.toFixed(2)),
      total: parseFloat(total.toFixed(2)),
      promoCode: cart.promoCode,
      itemCount: this.getCartCount()
    };
  },

  updateCartBadge() {
    const badges = document.querySelectorAll('.cart-count');
    const count = this.getCartCount();
    badges.forEach(badge => {
      badge.textContent = count;
      badge.style.display = count > 0 ? 'flex' : 'none';
    });
  }
};

// Auto initialize badges on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  CartManager.updateCartBadge();
});
