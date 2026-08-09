(function () {
  "use strict";

  /* ============================================================
     PRODUCT DATA
     ============================================================ */
  const products = [
    { id: 1,  name: "Serenity Lounge Chair",  cat: "seating", price: 450,  rating: 4.8, reviews: 300,
      img: "https://images.unsplash.com/photo-1573866926487-a1865558a9cf?auto=format&fit=crop&w=700&q=80" },
    { id: 2,  name: "Rustic Side Table",       cat: "tables",  price: 200,  rating: 4.9, reviews: 260,
      img: "https://images.unsplash.com/photo-1759722666772-06cf3bcc153c?auto=format&fit=crop&w=700&q=80" },
    { id: 3,  name: "Cascade Bookshelf",       cat: "tables",  price: 550,  rating: 4.8, reviews: 300,
      img: "https://images.unsplash.com/photo-1620388639945-990753377b58?auto=format&fit=crop&w=700&q=80" },
    { id: 4,  name: "Aurora Bed Frame",        cat: "bedroom", price: 1200, rating: 4.9, reviews: 300,
      img: "https://images.unsplash.com/photo-1562438668-bcf0ca6578f0?auto=format&fit=crop&w=700&q=80" },
    { id: 5,  name: "Maplecraft Dining Chairs",cat: "seating", price: 175,  rating: 4.8, reviews: 300,
      img: "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?auto=format&fit=crop&w=700&q=80" },
    { id: 6,  name: "Coastal Patio Set",       cat: "outdoor", price: 1050, rating: 4.8, reviews: 300,
      img: "https://images.unsplash.com/photo-1575519215322-2a0aa50bd814?auto=format&fit=crop&w=700&q=80" },
    { id: 7,  name: "Wren Lounge Chair",       cat: "seating", price: 420,  rating: 4.7, reviews: 214,
      img: "https://images.unsplash.com/photo-1605774337664-7a846e9cdf17?auto=format&fit=crop&w=700&q=80" },
    { id: 8,  name: "Amber Console",           cat: "tables",  price: 780,  rating: 4.6, reviews: 168,
      img: "https://images.unsplash.com/photo-1512212621149-107ffe572d2f?auto=format&fit=crop&w=700&q=80" },
    { id: 9,  name: "Loom Writing Desk",       cat: "tables",  price: 890,  rating: 4.9, reviews: 241,
      img: "https://images.unsplash.com/photo-1683582448281-fb82b0fd803b?auto=format&fit=crop&w=700&q=80" }
  ];

  const icons = {
    star: `<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6.6L22 9.3l-5 4.9L18.2 22 12 18.3 5.8 22 7 14.2l-5-4.9 7.1-.7z"/></svg>`
  };

  /* ============================================================
     RENDER PRODUCTS
     ============================================================ */
  const grid = document.getElementById("productGrid");

  function currency(n) {
    return "$" + n.toLocaleString("en-US");
  }

  function renderProducts(filter, limit) {
    let items = filter === "all" ? products : products.filter(p => p.cat === filter);
    if (limit) items = items.slice(0, limit);
    grid.innerHTML = items.map(p => `
      <article class="product-card" data-id="${p.id}">
        <div class="card-media">
          <img src="${p.img}" alt="${p.name}" loading="lazy">
          <button class="add-btn" data-id="${p.id}" aria-label="Add ${p.name} to cart">+</button>
        </div>
        <div class="card-body">
          <h3 class="card-name">${p.name}</h3>
          <div class="card-foot">
            <span class="card-price">${currency(p.price)}</span>
            <span class="card-rating">${icons.star} ${p.rating.toFixed(1)} (${p.reviews})</span>
          </div>
        </div>
      </article>
    `).join("");
  }

  let currentFilter = "all";
  let showingAll = false;
  renderProducts(currentFilter, 6);

  /* ============================================================
     FILTERS
     ============================================================ */
  const filterBtns = document.querySelectorAll(".filter-btn");
  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentFilter = btn.dataset.filter;
      showingAll = false;
      seeAllBtn.textContent = "See all pieces";
      renderProducts(currentFilter, 6);
    });
  });

  /* ============================================================
     SEE ALL
     ============================================================ */
  const seeAllBtn = document.getElementById("seeAllBtn");
  seeAllBtn.addEventListener("click", () => {
    showingAll = !showingAll;
    renderProducts(currentFilter, showingAll ? null : 6);
    seeAllBtn.textContent = showingAll ? "Show fewer" : "See all pieces";
  });

  /* ============================================================
     CART (session-only, in-memory)
     ============================================================ */
  let cartCount = 0;
  const cartCountEl = document.getElementById("cartCount");
  const toast = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
  }

  grid.addEventListener("click", (e) => {
    const btn = e.target.closest(".add-btn");
    if (!btn) return;

    const product = products.find(p => p.id === Number(btn.dataset.id));
    cartCount += 1;
    cartCountEl.textContent = cartCount;

    btn.textContent = "✓";
    btn.classList.add("added");
    setTimeout(() => {
      btn.textContent = "+";
      btn.classList.remove("added");
    }, 1200);

    if (product) showToast(`${product.name} added to cart`);
  });

  /* ============================================================
     MOBILE NAV
     ============================================================ */
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  /* ============================================================
     NEWSLETTER FORM (client-side only demo)
     ============================================================ */
  const form = document.getElementById("newsletterForm");
  const formNote = document.getElementById("formNote");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("email").value.trim();
    if (!email) return;
    formNote.textContent = `You're on the list — we'll write to ${email} before the next drop.`;
    form.reset();
  });

})();
