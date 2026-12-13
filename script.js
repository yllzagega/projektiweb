const products = [
  { id: 1, name: "Rice Milk Cleanser",  category: "Cleanse",    price: 18, img: "images/foto2.jpeg" },
  { id: 2, name: "Plum Foam Wash",      category: "Cleanse",    price: 16, img: "images/foto5.jpeg" },
  { id: 3, name: "Centella Glow Serum",  category: "Serum",      price: 28, img: "images/foto1.jpeg" },
  { id: 4, name: "Vitamin C Serum",  category: "Serum",      price: 26, img: "images/foto7.jpeg" },
  { id: 5, name: "NAD+ Mouisturizing Cream", category: "Moisturize", price: 32, img: "images/foto3.jpeg" },
  { id: 6, name: "Hyaluronic Acid Gel Cream", category: "Moisturize", price: 30, img: "images/foto9.jpeg" },
  { id: 7, name: "Collagen Face Mask",  category: "Mask",    price: 5, img: "images/foto10.jpeg" },
  { id: 8, name: "Niacinamide Face Mask",  category: "Mask",    price: 5, img: "images/foto11.jpeg" },
];

const $ = (selector) => document.querySelector(selector);
const money = (n) => "$" + n.toFixed(2);

function initSlider() {
  const slider = $("#slider");
  if (!slider) return;

  const track = slider.querySelector(".slides");
  const total = slider.querySelectorAll(".slide").length;
  const dotsBox = $("#dots");
  let current = 0;
  let timer = null;

  for (let i = 0; i < total; i++) {
    const dot = document.createElement("button");
    dot.className = "dot";
    dot.setAttribute("aria-label", "Go to slide " + (i + 1));
    dot.addEventListener("click", () => { goTo(i); restart(); });
    dotsBox.appendChild(dot);
  }

  function goTo(i) {
    current = (i + total) % total;
    track.style.transform = "translateX(-" + current * 100 + "%)";
    dotsBox.querySelectorAll(".dot").forEach((dot, idx) => {
      dot.classList.toggle("active", idx === current);
    });
  }

  function restart() {
    clearInterval(timer);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    timer = setInterval(() => goTo(current + 1), 5000);
  }

  $("#prev").addEventListener("click", () => { goTo(current - 1); restart(); });
  $("#next").addEventListener("click", () => { goTo(current + 1); restart(); });

  goTo(0);
  restart();
}

function initShop() {
  const grid = $("#grid");
  if (!grid) return;

  const tabs = $("#tabs");
  const search = $("#q");
  const cartPanel = $("#cart");
  const overlay = $("#overlay");
  const itemsList = $("#items");
  const msg = $("#msg");

  let cart = [];
  let activeCategory = "All";

  function renderTabs() {
    const categories = ["All", ...new Set(products.map((p) => p.category))];
    tabs.innerHTML = categories
      .map((c) => `<button class="tab ${c === activeCategory ? "active" : ""}" data-cat="${c}">${c}</button>`)
      .join("");
  }

  function renderProducts() {
    const term = search.value.trim().toLowerCase();
    const list = products.filter((p) =>
      (activeCategory === "All" || p.category === activeCategory) &&
      p.name.toLowerCase().includes(term)
    );

    grid.innerHTML = list.length
      ? list.map((p) => `
          <article class="product">
            <img src="${p.img}" alt="${p.name}">
            <div class="product-info">
              <h3>${p.name}</h3>
              <span class="cat">${p.category}</span>
              <span class="price">${money(p.price)}</span>
              <button class="btn" data-add="${p.id}">Add to cart</button>
            </div>
          </article>`).join("")
      : '<p class="empty">No products found.</p>';
  }

  function renderCart() {
    let sum = 0;
    let count = 0;

    itemsList.innerHTML = cart.map((item) => {
      const p = products.find((x) => x.id === item.id);
      sum += p.price * item.qty;
      count += item.qty;
      return `
        <li>
          <span class="item-name">${p.name}<small>${money(p.price)}</small></span>
          <span class="qty">
            <button data-action="minus" data-id="${p.id}" aria-label="Decrease quantity">−</button>
            ${item.qty}
            <button data-action="plus" data-id="${p.id}" aria-label="Increase quantity">+</button>
          </span>
          <button class="remove" data-action="remove" data-id="${p.id}">Remove</button>
        </li>`;
    }).join("");

    $("#total").textContent = money(sum);
    $("#cart-count").textContent = count;
  }

  function addToCart(id) {
    const item = cart.find((i) => i.id === id);
    if (item) item.qty++;
    else cart.push({ id, qty: 1 });
    renderCart();
  }

  function changeQty(id, action) {
    const item = cart.find((i) => i.id === id);
    if (!item) return;
    if (action === "plus") item.qty++;
    if (action === "minus") item.qty--;
    if (action === "remove" || item.qty <= 0) cart = cart.filter((i) => i.id !== id);
    renderCart();
  }

  function openCart(open) {
    cartPanel.classList.toggle("open", open);
    overlay.classList.toggle("show", open);
    if (open) msg.textContent = "";
  }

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
}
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
