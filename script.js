console.log("MONIQUECAKESNMORE website is ready!");

// 1. Saved Dark / Light Theme
const themeToggle = document.getElementById("theme-toggle");
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  if (themeToggle) themeToggle.textContent = "Light Mode";
}
themeToggle?.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");
  themeToggle.textContent = isDark ? "Light Mode" : "Dark Mode";
});

// 2. Mobile Menu Toggle
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
menuToggle?.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

// 3. Menu Filter Buttons
const filterButtons = document.querySelectorAll(".filter-btn");
const cards = document.querySelectorAll(".card");
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;
    cards.forEach((card) => {
      const match = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("hidden", !match);
    });
  });
});

// 4. Order Form Validation
const form = document.getElementById("contact-form");
const statusEl = document.getElementById("form-status");
form?.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email.includes("@") || message.length < 5) {
    statusEl.textContent = "Please enter your name, a valid email, and your order details.";
    return;
  }
  statusEl.textContent = `Thank you, ${name}! Your order request for Moniquecakesnmore has been received.`;
  form.reset();
});