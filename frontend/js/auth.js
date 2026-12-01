/**
 * FoodExpress - Authentication Module
 * Phase 4: Connected to Node.js + Express + MySQL backend
 */

const AUTH_STORAGE_KEY = "foodexpress_user";
const TOKEN_STORAGE_KEY = "foodexpress_token";

const API_BASE_URL = "http://localhost:5000/api";

const AuthManager = {

  // Get logged-in user
  getCurrentUser() {
    try {
      const data = localStorage.getItem(AUTH_STORAGE_KEY);

      if (data) {
        return JSON.parse(data);
      }
    } catch (error) {
      console.error("Failed to read user from localStorage:", error);
    }

    return null;
  },


  // Get JWT token
  getToken() {
    return localStorage.getItem(TOKEN_STORAGE_KEY);
  },


  // LOGIN
  async login(email, password) {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email: email.trim(),
          password: password
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }

      // Save JWT
      localStorage.setItem(TOKEN_STORAGE_KEY, data.token);

      // Save user
      localStorage.setItem(
        AUTH_STORAGE_KEY,
        JSON.stringify(data.user)
      );

      window.dispatchEvent(
        new CustomEvent("authChanged", {
          detail: data.user
        })
      );

      return data.user;

    } catch (error) {
      console.error("Login error:", error);
      throw error;
    }
  },


  // REGISTER
  async register(name, email, password, phone, address = "") {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          password: password,
          phone: phone || "",
          address: address || ""
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Registration failed");
      }

      return data;

    } catch (error) {
      console.error("Registration error:", error);
      throw error;
    }
  },


  // LOGOUT
  logout() {
    localStorage.removeItem(AUTH_STORAGE_KEY);
    localStorage.removeItem(TOKEN_STORAGE_KEY);

    window.dispatchEvent(
      new CustomEvent("authChanged", {
        detail: null
      })
    );
  },


  // Update profile locally for now
  updateProfile(updates) {
    const user = this.getCurrentUser();

    if (!user) {
      return null;
    }

    const updatedUser = {
      ...user,
      ...updates
    };

    localStorage.setItem(
      AUTH_STORAGE_KEY,
      JSON.stringify(updatedUser)
    );

    window.dispatchEvent(
      new CustomEvent("authChanged", {
        detail: updatedUser
      })
    );

    return updatedUser;
  },


  // Update navbar
  updateNavbarAuth() {
    const user = this.getCurrentUser();

    const container = document.getElementById(
      "navbar-auth-container"
    );

    if (!container) {
      return;
    }

    const isSubdir =
      window.location.pathname.includes("/admin/") ||
      window.location.pathname.includes("/restaurant-owner/");

    const pathPrefix = isSubdir ? "../" : "";

    if (user) {

      let roleSpecificLinks = "";

      if (user.role === "restaurant_owner") {
        roleSpecificLinks =
          `<a href="${pathPrefix}restaurant-owner/dashboard.html"
              class="dropdown-item">
              🏪 Restaurant Portal
           </a>`;
      }

      if (user.role === "admin") {
        roleSpecificLinks =
          `<a href="${pathPrefix}admin/dashboard.html"
              class="dropdown-item">
              🛡️ Admin Portal
           </a>`;
      }

      container.innerHTML = `
        <div class="user-nav-dropdown" id="user-dropdown-toggle">

          <button class="user-nav-pill"
                  type="button"
                  aria-haspopup="true">

            <span>${user.avatar || "👤"}</span>

            <span>${user.name.split(" ")[0]}</span>

            <span style="font-size:0.7rem;
                         color:var(--text-muted);">
              ▼
            </span>

          </button>

          <div class="dropdown-menu"
               id="user-dropdown-menu">

            <div style="
              padding:0.5rem 1.2rem;
              border-bottom:1px solid var(--border-color);
            ">

              <strong style="
                display:block;
                font-size:0.85rem;
              ">
                ${user.name}
              </strong>

              <small style="
                color:var(--text-muted);
                font-size:0.75rem;
              ">
                ${user.email}
              </small>

              <span class="badge badge-primary"
                    style="
                      margin-top:4px;
                      display:inline-block;
                    ">
                ${user.role.toUpperCase()}
              </span>

            </div>

            ${roleSpecificLinks}

            <a href="${pathPrefix}profile.html"
               class="dropdown-item">
              👤 My Profile
            </a>

            <a href="${pathPrefix}orders.html"
               class="dropdown-item">
              📦 My Orders
            </a>

            <div class="dropdown-divider"></div>

            <a href="#"
               id="nav-logout-btn"
               class="dropdown-item"
               style="color:var(--danger);">
              🚪 Sign Out
            </a>

          </div>
        </div>
      `;


      const toggle =
        document.getElementById("user-dropdown-toggle");

      const menu =
        document.getElementById("user-dropdown-menu");


      if (toggle && menu) {
        toggle.addEventListener("click", (event) => {

          event.stopPropagation();

          menu.classList.toggle("show");

        });
      }


      const logoutBtn =
        document.getElementById("nav-logout-btn");


      if (logoutBtn) {

        logoutBtn.addEventListener("click", (event) => {

          event.preventDefault();

          AuthManager.logout();

          if (typeof showToast === "function") {
            showToast(
              "Signed out successfully",
              "info"
            );
          }

          setTimeout(() => {
            window.location.href =
              `${pathPrefix}index.html`;
          }, 400);

        });
      }

    } else {

      container.innerHTML = `
        <div style="
          display:flex;
          gap:var(--spacing-sm);
          align-items:center;
        ">

          <a href="${pathPrefix}login.html"
             class="btn btn-secondary btn-sm">
            Sign In
          </a>

          <a href="${pathPrefix}register.html"
             class="btn btn-primary btn-sm">
            Register
          </a>

        </div>
      `;
    }
  }
};


// Close dropdowns
document.addEventListener("click", () => {

  const menus =
    document.querySelectorAll(".dropdown-menu");

  menus.forEach(menu => {
    menu.classList.remove("show");
  });

});


// Update navbar when page loads
document.addEventListener("DOMContentLoaded", () => {

  AuthManager.updateNavbarAuth();

});


// Update navbar when authentication changes
window.addEventListener("authChanged", () => {

  AuthManager.updateNavbarAuth();

});