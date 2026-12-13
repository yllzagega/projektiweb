const products = [
  { id: 1, name: "Rice Milk Cleanser",  category: "Cleanse",    price: 18, img: "images/foto2.jpeg" },
  { id: 2, name: "Plum Foam Wash",      category: "Cleanse",    price: 16, img: "images/foto5.jpeg" },
  { id: 3, name: "Centella Glow Serum",  category: "Serum",      price: 28, img: "images/foto1.jpeg" },
  { id: 4, name: "Vitamin C Serum",  category: "Serum",      price: 26, img: "images/foto7.jpg" },
  { id: 5, name: "NAD+ Mouisturizing Cream", category: "Moisturize", price: 32, img: "images/foto3.jpeg" },
  { id: 6, name: "Hyaluronic Acid Gel Cream", category: "Moisturize", price: 30, img: "images/foto9.jpeg" },
  { id: 7, name: "Collagen Face Mask",  category: "Mask",    price: 5, img: "images/foto10.jpeg" },
  { id: 8, name: "Niacinamide Face Mask",  category: "Mask",    price: 5, img: "images/foto11.jpeg" },
];
tabs.addEventListener("click", (e) => {
    if (!e.target.dataset.cat) return;
    activeCategory = e.target.dataset.cat;
    renderTabs();
    renderProducts();
  });

  search.addEventListener("input", renderProducts);

  grid.addEventListener("click", (e) => {
    if (e.target.dataset.add) addToCart(Number(e.target.dataset.add));
  });

  itemsList.addEventListener("click", (e) => {
    if (e.target.dataset.action) changeQty(Number(e.target.dataset.id), e.target.dataset.action);
  });

  $("#open-cart").addEventListener("click", () => openCart(true));
  $("#close-cart").addEventListener("click", () => openCart(false));
  overlay.addEventListener("click", () => openCart(false));

  $("#checkout").addEventListener("click", () => {
    if (cart.length === 0) {
      msg.textContent = "Your cart is empty.";
      return;
    }
    cart = [];
    renderCart();
    msg.textContent = "Thank you for your order ♡";
  });

  renderTabs();
  renderProducts();
  renderCart();
function initPasswordToggles() {
  document.querySelectorAll(".toggle-pw").forEach((btn) => {
    btn.addEventListener("click", () => {
      const input = document.getElementById(btn.dataset.target);
      const show = input.type === "password";
      input.type = show ? "text" : "password";
      btn.textContent = show ? "Hide" : "Show";
    });
  });
}

function showMessage(form, text, type) {
  const box = form.querySelector(".form-msg");
  box.textContent = text;
  box.className = "form-msg " + type;
}

function initForms() {
  const loginForm = $("#login-form");
  const registerForm = $("#register-form");

  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!loginForm.email.value.includes("@") || loginForm.password.value === "") {
        showMessage(loginForm, "Please enter a valid email and your password.", "error");
        return;
      }
      showMessage(loginForm, "Welcome back ♡", "success");
    });
  }

  if (registerForm) {
    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const f = registerForm;

      if (f.elements["name"].value.trim() === "" || !f.email.value.includes("@")) {
        showMessage(f, "Please enter your name and a valid email.", "error");
      } else if (f.password.value.length < 6) {
        showMessage(f, "Password must have at least 6 characters.", "error");
      } else if (f.password.value !== f.confirm.value) {
        showMessage(f, "Passwords do not match.", "error");
      } else if (f.concern.value === "") {
        showMessage(f, "Please choose your main skin concern.", "error");
      } else if (!f.skin.value) {
        showMessage(f, "Please choose your skin type.", "error");
      } else if (!f.terms.checked) {
        showMessage(f, "Please agree to the terms.", "error");
      } else {
        showMessage(f, "Your account was created ♡", "success");
        f.reset();
      }
    });
  }
}

initSlider();
initShop();
initPasswordToggles();
initForms();