// Contact Form Validation
document.querySelector("#contactForm").addEventListener("submit", function (e) {
  e.preventDefault();
  alert("✅ Your message has been sent successfully!");
  this.reset();
});

// Newsletter Form
document.querySelector("#newsletterForm").addEventListener("submit", function (e) {
  e.preventDefault();
  alert("🎉 Thanks for subscribing!");
  this.reset();
});

// FAQ Accordion
document.querySelectorAll(".faq-question").forEach((btn) => {
  btn.addEventListener("click", () => {
    const isOpen = btn.getAttribute("aria-expanded") === "true";
    btn.setAttribute("aria-expanded", !isOpen);
    const answer = btn.nextElementSibling;
    answer.hidden = isOpen;
  });
});

// Live Chat Toggle
document.getElementById("liveChatBtn").addEventListener("click", () => {
  document.getElementById("chatWidget").hidden = false;
});

document.getElementById("closeChatBtn").addEventListener("click", () => {
  document.getElementById("chatWidget").hidden = true;
});

// Show scroll to top button
const scrollTopBtn = document.getElementById('scrollTopBtn');
window.onscroll = () => {
  scrollTopBtn.style.display = window.scrollY > 300 ? 'block' : 'none';
};
scrollTopBtn.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });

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