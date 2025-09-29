// Slider Functionality
const slides = document.querySelectorAll('.slide');
const prevBtn = document.querySelector('.slider-btn.prev');
const nextBtn = document.querySelector('.slider-btn.next');
let current = 0;

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.remove('active');
    if (i === index) slide.classList.add('active');
  });
}

function nextSlide() {
  current = (current + 1) % slides.length;
  showSlide(current);
}

function prevSlide() {
  current = (current - 1 + slides.length) % slides.length;
  showSlide(current);
}

if (prevBtn && nextBtn && slides.length) {
  prevBtn.addEventListener('click', prevSlide);
  nextBtn.addEventListener('click', nextSlide);

  setInterval(nextSlide, 5000);
}

// Product Search Filter
const searchInput = document.getElementById('productSearch');
const productCards = document.querySelectorAll('.product-card');

if (searchInput) {
  searchInput.addEventListener('input', function () {
    const query = this.value.toLowerCase();

    productCards.forEach(card => {
      const name = card.getAttribute('data-name').toLowerCase();
      card.style.display = name.includes(query) ? '' : 'none';
    });
  });
}

// Price Range Display
const priceRange = document.getElementById("priceRange");
const priceValue = document.getElementById("priceValue");

if (priceRange && priceValue) {
  priceRange.addEventListener("input", () => {
    priceValue.textContent = priceRange.value;
  });
}

// Scroll To Top Button
const scrollTopBtn = document.getElementById('scrollTopBtn');
window.onscroll = () => {
  scrollTopBtn.style.display = window.scrollY > 300 ? 'block' : 'none';
};
if(scrollTopBtn){
  scrollTopBtn.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Cart Logic
let cart = JSON.parse(localStorage.getItem("glowCart")) || [];

// Update cart count badge
function updateCartCount() {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartCount = document.getElementById("cart-count");
  if (cartCount) {
    cartCount.textContent = totalItems;
  }
}

// Toast Notification
function showToast(message) {
  const toast = document.createElement("div");
  toast.textContent = message;
  toast.className = "toast";
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

// Add to cart function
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

// Cart Sidebar toggle and render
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

  // Close sidebar button
  const closeBtn = document.getElementById("close-cart");
  if (closeBtn) closeBtn.onclick = toggleCartSidebar;

  // Clear cart button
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

  // Order now button
  const orderNowBtn = document.getElementById("order-now");
  if (orderNowBtn) {
    orderNowBtn.onclick = () => {
      if (cart.length > 0) {
        alert("Thank you for your order!");
        cart = [];
        localStorage.removeItem("glowCart");
        updateCartCount();
        renderCartSidebar();
      }
    };
  }
}

// Initialization
document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();

  // Newsletter form submit handler (if present)
  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', e => {
      e.preventDefault();
      alert('Thank you for subscribing!');
    });
  }

  // Add to cart buttons setup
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

  // Cart sidebar toggle button (make sure your cart button has id="cart-toggle")
  const cartToggleBtn = document.getElementById("cart-toggle");
  if (cartToggleBtn) {
    cartToggleBtn.addEventListener("click", e => {
      e.preventDefault();
      toggleCartSidebar();
    });
  }

  // Render cart sidebar on load if open
  renderCartSidebar();
});


document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.getElementById('searchInput');
  const categorySelect = document.getElementById('categorySelect');
  const priceRange = document.getElementById('priceRange');
  const priceValue = document.getElementById('priceValue');
  const sortSelect = document.getElementById('sortSelect');

  const productGrid = document.querySelector('.product-grid');
  const products = Array.from(productGrid.querySelectorAll('.product-card'));

  function filterAndSortProducts() {
    const searchQuery = searchInput.value.toLowerCase();
    const selectedCategory = categorySelect.value;
    const maxPrice = parseFloat(priceRange.value);
    const sortOption = sortSelect.value;

    // Filter products
    let filteredProducts = products.filter(product => {
      const name = product.querySelector('h4').textContent.toLowerCase();

      const category = product.getAttribute('data-category') || 'all';

      const priceText = product.querySelector('.price').textContent.replace('$', '');
      const price = parseFloat(priceText);

      const matchesSearch = name.includes(searchQuery);
      const matchesCategory = selectedCategory === 'all' || category === selectedCategory;
      const matchesPrice = price <= maxPrice;

      return matchesSearch && matchesCategory && matchesPrice;
    });

    // Sort products
    filteredProducts.sort((a, b) => {
      const priceA = parseFloat(a.querySelector('.price').textContent.replace('$', ''));
      const priceB = parseFloat(b.querySelector('.price').textContent.replace('$', ''));
      const nameA = a.querySelector('h4').textContent.toLowerCase();
      const nameB = b.querySelector('h4').textContent.toLowerCase();

      switch (sortOption) {
        case 'newest':
          // If you have a data-date attribute, sort by that descending. For now, just keep original order.
          return 0;
        case 'popular':
          // If you have popularity data, sort by that. Otherwise, keep original.
          return 0;
        case 'low-high':
          return priceA - priceB;
        case 'high-low':
          return priceB - priceA;
        default:
          return 0;
      }
    });

    // Clear grid and append filtered products
    productGrid.innerHTML = '';
    filteredProducts.forEach(product => productGrid.appendChild(product));
  }

  // Update price value label
  priceValue.textContent = priceRange.value;

  // Event listeners
  searchInput.addEventListener('input', filterAndSortProducts);
  categorySelect.addEventListener('change', filterAndSortProducts);
  priceRange.addEventListener('input', () => {
    priceValue.textContent = priceRange.value;
    filterAndSortProducts();
  });
  sortSelect.addEventListener('change', filterAndSortProducts);

  filterAndSortProducts();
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