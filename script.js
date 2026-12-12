const products = [
  {
    name: "The Sunday Throw",
    category: "Home",
    price: 68,
    badge: "Bestseller",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80",
    alt: "Soft neutral throw and cushions in a warm living room"
  },
  {
    name: "Daybreak Ceramic Mug",
    category: "Kitchen",
    price: 28,
    badge: "Made by hand",
    image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=800&q=80",
    alt: "Handmade ceramic mug in a soft, natural glaze"
  },
  {
    name: "Slow Morning Candle",
    category: "Wellness",
    price: 32,
    badge: "",
    image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=800&q=80",
    alt: "Minimal candle for a quiet evening at home"
  },
  {
    name: "Sunday Market Tote",
    category: "Home",
    price: 24,
    badge: "Everyday favorite",
    image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80",
    alt: "Simple, durable everyday market tote"
  },
  {
    name: "Olive Wood Spoons",
    category: "Kitchen",
    price: 36,
    badge: "",
    image: "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=800&q=80",
    alt: "Natural wooden kitchen utensils ready for everyday cooking"
  },
  {
    name: "Cloud Nine Bath Soak",
    category: "Wellness",
    price: 22,
    badge: "A little self-care",
    image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=800&q=80",
    alt: "Thoughtfully packaged bath and body care"
  },
  {
    name: "Gather Stoneware Bowl",
    category: "Kitchen",
    price: 42,
    badge: "",
    image: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=800&q=80",
    alt: "Hand-finished stoneware bowl for serving and sharing"
  },
  {
    name: "Little Rituals Tray",
    category: "Home",
    price: 34,
    badge: "New",
    image: "https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?auto=format&fit=crop&w=800&q=80",
    alt: "Small decorative tray styled with everyday essentials"
  }
];

const productGrid = document.querySelector("#product-grid");
const emptyState = document.querySelector("#empty-state");
const searchInput = document.querySelector("#search-input");
const cartCount = document.querySelector("#cart-count");
const cartButton = document.querySelector("#cart-button");
const toast = document.querySelector("#toast");
const filterButtons = [...document.querySelectorAll(".filter-button")];
let activeCategory = "All";
let itemCount = 0;
let toastTimeout;

function renderProducts() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  const visibleProducts = products.filter((product) => {
    const matchesCategory = activeCategory === "All" || product.category === activeCategory;
    const matchesSearch = `${product.name} ${product.category}`.toLowerCase().includes(searchTerm);
    return matchesCategory && matchesSearch;
  });

  productGrid.innerHTML = visibleProducts.map((product) => {
    const badge = product.badge ? `<span class="product-badge">${product.badge}</span>` : "";
    return `
      <article class="product-card">
        <div class="product-image-wrap">
          <img class="product-image" src="${product.image}" alt="${product.alt}" loading="lazy">
          ${badge}
          <button class="favorite-button" type="button" aria-label="Save ${product.name} to favorites" aria-pressed="false">♡</button>
          <button class="quick-add" type="button" data-product="${product.name}">Add to bag — $${product.price}</button>
        </div>
        <div class="product-info">
          <div><h3 class="product-name">${product.name}</h3><p class="product-category">${product.category}</p></div>
          <span class="product-price">$${product.price}</span>
        </div>
      </article>`;
  }).join("");

  emptyState.hidden = visibleProducts.length > 0;
  productGrid.hidden = visibleProducts.length === 0;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");
  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => toast.classList.remove("visible"), 2400);
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.category;
    filterButtons.forEach((filter) => {
      const isActive = filter === button;
      filter.classList.toggle("active", isActive);
      filter.setAttribute("aria-pressed", String(isActive));
    });
    renderProducts();
  });
});

document.querySelectorAll("[data-nav-category]").forEach((link) => {
  link.addEventListener("click", () => {
    const matchingFilter = filterButtons.find((button) => button.dataset.category === link.dataset.navCategory);
    if (matchingFilter) matchingFilter.click();
  });
});

document.querySelector("#view-all").addEventListener("click", () => {
  const everythingFilter = filterButtons.find((button) => button.dataset.category === "All");
  everythingFilter.click();
  searchInput.value = "";
  renderProducts();
});

searchInput.addEventListener("input", renderProducts);

productGrid.addEventListener("click", (event) => {
  const addButton = event.target.closest(".quick-add");
  if (addButton) {
    itemCount += 1;
    cartCount.textContent = String(itemCount);
    cartButton.setAttribute("aria-label", `Shopping bag, ${itemCount} ${itemCount === 1 ? "item" : "items"}`);
    showToast(`${addButton.dataset.product} added to your bag`);
    return;
  }

  const favoriteButton = event.target.closest(".favorite-button");
  if (favoriteButton) {
    const isFavorite = favoriteButton.getAttribute("aria-pressed") !== "true";
    favoriteButton.setAttribute("aria-pressed", String(isFavorite));
    favoriteButton.textContent = isFavorite ? "♥" : "♡";
    showToast(isFavorite ? "Saved to your favorites" : "Removed from your favorites");
  }
});

cartButton.addEventListener("click", () => {
  showToast(itemCount ? `You have ${itemCount} ${itemCount === 1 ? "item" : "items"} in your bag` : "Your bag is waiting for something lovely");
});

document.querySelector("#newsletter-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const emailInput = document.querySelector("#email-input");
  document.querySelector("#newsletter-message").textContent = `You're on the list. Keep an eye on ${emailInput.value}!`;
  emailInput.value = "";
});

renderProducts();
