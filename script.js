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
