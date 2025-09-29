// Show scroll to top button
const scrollTopBtn = document.getElementById('scrollTopBtn');
window.onscroll = () => {
  scrollTopBtn.style.display = window.scrollY > 300 ? 'block' : 'none';
};
scrollTopBtn.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });

// Load cart from localStorage or initialize
let cart = JSON.parse(localStorage.getItem("glowCart")) || [];

// Update cart count badge
function updateCartCount() {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartCount = document.getElementById("cart-count");
  if (cartCount) {
    cartCount.textContent = totalItems;
  }
}

// Optional toast notification
function showToast(message) {
  const toast = document.createElement("div");
  toast.textContent = message;
  toast.className = "toast";
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

// Add product to cart
function addToCart(id, name, price, image) {
  const existingItem = cart.find(item => item.id === id);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ id, name, price, image, quantity: 1 });
  }

  localStorage.setItem("glowCart", JSON.stringify(cart));
  updateCartCount();
  showToast(`${name} added to cart!`);
}

document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();

  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', e => {
      e.preventDefault();
      alert('Thank you for subscribing!');
    });
  }

  const cartButtons = document.querySelectorAll(".add-to-cart");
  cartButtons.forEach(button => {
    button.addEventListener("click", () => {
      const id = button.dataset.id;
      const name = button.dataset.name;
      const price = parseFloat(button.dataset.price);
      const image = button.dataset.image;

      addToCart(id, name, price, image);
    });
  });
});

// Cart Sidebar Logic
function toggleCartSidebar() {
  const sidebar = document.querySelector(".cart-sidebar");
  if (sidebar) {
    sidebar.classList.toggle("open");
    renderCartSidebar();
  }
}

function renderCartSidebar() {
  const sidebar = document.querySelector(".cart-sidebar");
  if (!sidebar) return;

  // Clear current content
  sidebar.innerHTML = `
    <div class="cart-header">
      <h2>Your Cart</h2>
      <button class="close-btn" id="close-cart">&times;</button>
    </div>
  `;

  if (cart.length === 0) {
    sidebar.innerHTML += `<p class="empty-msg">Your cart is empty.</p>`;
  } else {
    cart.forEach(item => {
      sidebar.innerHTML += `
        <div class="cart-item">
          <img src="${item.image}" alt="${item.name}">
          <div class="cart-item-details">
            <h4>${item.name}</h4>
            <p>Qty: ${item.quantity}</p>
            <p>$${(item.price * item.quantity).toFixed(2)}</p>
          </div>
        </div>
      `;
    });

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    sidebar.innerHTML += `
      <div class="cart-summary">
        <strong>Total:</strong> $${total.toFixed(2)}
      </div>
      <div class="cart-buttons">
        <button class="clear-btn" id="clear-cart">Clear Cart</button>
        <button class="order-btn" id="order-now">Order Now</button>
      </div>
    `;
  }

  // Close sidebar
  document.getElementById("close-cart").onclick = toggleCartSidebar;

  // Clear cart
  const clearBtn = document.getElementById("clear-cart");
  if (clearBtn) {
    clearBtn.onclick = () => {
      cart = [];
      localStorage.removeItem("glowCart");
      updateCartCount();
      renderCartSidebar();
      showToast("Cart cleared!");
    };
  }

  // Order Now
  const orderNowBtn = document.getElementById("order-now");
  if (orderNowBtn) {
    orderNowBtn.onclick = () => {
      if (cart.length > 0) {
        // Example action: alert. You can redirect instead.
        alert("Thank you for your order!");
        cart = [];
        localStorage.removeItem("glowCart");
        updateCartCount();
        renderCartSidebar();
      }
    };
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const cartToggleBtn = document.getElementById("cart-toggle");
  if (cartToggleBtn) {
    cartToggleBtn.addEventListener("click", (e) => {
      e.preventDefault(); // prevent default link
      toggleCartSidebar();
    });
  }

  renderCartSidebar();
});

const loginBtn = document.querySelector(".login-btn");
const registerBtn = document.querySelector(".register-btn");
const modal = document.getElementById("authModal");
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const successMsg = document.getElementById("authSuccessMessage");

loginBtn.addEventListener("click", (e) => {
  e.preventDefault();
  modal.classList.remove("hidden");
  switchTab("login");
});

registerBtn.addEventListener("click", (e) => {
  e.preventDefault();
  modal.classList.remove("hidden");
  switchTab("register");
});

function closeAuthModal() {
  modal.classList.add("hidden");
  successMsg.textContent = "";
}

function switchTab(tab) {
  if (tab === 'login') {
    loginForm.classList.remove("hidden");
    registerForm.classList.add("hidden");
    document.getElementById("loginTab").classList.add("active");
    document.getElementById("registerTab").classList.remove("active");
  } else {
    registerForm.classList.remove("hidden");
    loginForm.classList.add("hidden");
    document.getElementById("registerTab").classList.add("active");
    document.getElementById("loginTab").classList.remove("active");
  }
}

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  successMsg.textContent = "Your Login Success. Thank you!";
  setTimeout(() => {
    closeAuthModal();
    document.querySelector('.login-btn').classList.add('hidden');
    document.querySelector('.register-btn').classList.add('hidden');
    document.getElementById('userIcon').classList.remove('hidden');
  }, 2000);
});

registerForm.addEventListener("submit", (e) => {
  e.preventDefault();
  successMsg.textContent = "Your Register Success. Thank you!";
  setTimeout(() => {
    closeAuthModal();
    document.querySelector('.login-btn').classList.add('hidden');
    document.querySelector('.register-btn').classList.add('hidden');
    document.getElementById('userIcon').classList.remove('hidden');
  }, 2000);
});