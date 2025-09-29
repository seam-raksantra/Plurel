// Accordion Functionality
const accordionBtns = document.querySelectorAll(".accordion-btn");
accordionBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const content = btn.nextElementSibling;
    btn.classList.toggle("active");
    content.style.display = content.style.display === "block" ? "none" : "block";
  });
});

// Filter Functionality
const filterBtns = document.querySelectorAll('.filter-btn');
const tips = document.querySelectorAll('.tip-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelector('.filter-btn.active')?.classList.remove('active');
    btn.classList.add('active');
    const type = btn.dataset.type;

    tips.forEach(card => {
      if (type === 'all' || card.dataset.type === type) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  });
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

document.addEventListener("DOMContentLoaded", () => {
  const openBtn = document.getElementById("open-quiz-btn");
  const closeBtn = document.getElementById("close-quiz-btn");
  const quizModal = document.getElementById("quiz-modal");
  const quizForm = document.getElementById("skin-quiz-form");
  const quizResult = document.getElementById("quiz-result");

  openBtn.addEventListener("click", () => {
    quizModal.classList.remove("hidden");
  });

  closeBtn.addEventListener("click", () => {
    quizModal.classList.add("hidden");
    quizResult.classList.add("hidden");
  });

  quizForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const q1 = quizForm.q1.value;
    const q2 = quizForm.q2.value;
    const q3 = quizForm.q3.value;

    let recommendation = "✨ Here's your skincare tip:\n";

    if (q1 === "dry") {
      recommendation += "- Use hydrating cleansers and heavy moisturizers.\n";
    } else if (q1 === "oily") {
      recommendation += "- Use gel-based cleansers and oil-free moisturizers.\n";
    } else if (q1 === "combination") {
      recommendation += "- Use balanced products for T-zone and cheeks.\n";
    } else {
      recommendation += "- Stick with light, non-irritating skincare.\n";
    }

    if (q2 === "yes") {
      recommendation += "- Look for salicylic acid or benzoyl peroxide.\n";
    }

    if (q3 === "yes") {
      recommendation += "- Choose fragrance-free and calming products (e.g., aloe, chamomile).\n";
    }

    quizResult.innerText = recommendation;
    quizResult.classList.remove("hidden");
  });
});