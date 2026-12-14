// Base URL: https://http-api-1.zavhorodnii.org
// Docs:     https://http-api-1.zavhorodnii.org/doc
import { jwtDecode } from "https://esm.sh/jwt-decode@4";
const list = document.querySelector(".product-list");

// === AI-GENERATED START: Pagination state, numbered buttons, and fetch logic ===
const nextButton = document.querySelector("#next");
const prevButton = document.querySelector("#prev");
const nameEl = document.querySelector("#name");
const logoutButton = document.querySelector("#logout-btn");
const pageNumbersEl = document.querySelector("#page-numbers");
const statusEl = document.querySelector("#status");

const LIMIT = 10;
let currentPage = 1;

function renderPaginationButtons(page, totalPages) {
  pageNumbersEl.innerHTML = "";

  const pages = [];
  for (let i = 1; i <= totalPages; i++) {
    if (
      i === 1 ||
      i === totalPages ||
      (i >= page - 1 && i <= page + 1)
    ) {
      pages.push(i);
    } else if (pages[pages.length - 1] !== "...") {
      pages.push("...");
    }
  }

  for (const item of pages) {
    if (item === "...") {
      const span = document.createElement("span");
      span.className = "page-ellipsis";
      span.textContent = "…";
      pageNumbersEl.appendChild(span);
      continue;
    }

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn btn-page";
    btn.textContent = item;

    if (item === page) {
      btn.classList.add("active");
      btn.setAttribute("aria-current", "page");
    } else {
      btn.addEventListener("click", () => {
        loadPage(item);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    pageNumbersEl.appendChild(btn);
  }
}

async function loadPage(page) {
  statusEl.classList.remove("error");
  statusEl.textContent = "Loading products...";
  nextButton.disabled = true;
  prevButton.disabled = true;

  // Read the JWT saved during login
  const token = localStorage.getItem("token");


  try {
    const request = await fetch(`/api/products?page=${page}&limit=${LIMIT}`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {}
    });

    // If missing or expired token, send user to the login page
    if (request.status === 401) {
      window.location.href = "/login.html";
      return;
    }

    if (!request.ok) {
      throw new Error(`HTTP error ${request.status}`);
    }

    const response = await request.json();
    const products = response["data"];
    const paginationResp = response["pagination"];

    list.innerHTML = "";
    addElements(products);

    currentPage = paginationResp["page"];
    nextButton.disabled = !paginationResp["hasNext"];
    prevButton.disabled = !paginationResp["hasPrev"];
    renderPaginationButtons(currentPage, paginationResp["totalPages"]);
    statusEl.textContent = `Showing ${products.length} of ${paginationResp["total"]} products`;

    const payload = jwtDecode(token);
    nameEl.textContent = payload["login"];
  } catch (error) {
    statusEl.classList.add("error");
    statusEl.textContent = "Failed to load products.";
    console.error(error);
  }
}
// === AI-GENERATED END ===

function addElements(data) {
  for (const element of data) {
    var product = document.createElement("li");
    product.classList.add("product");
    var productThumb = document.createElement("div");
    productThumb.classList.add("product-thumb");
    var productInfo = document.createElement("div");
    productInfo.classList.add("product-info");
    var productTop = document.createElement("div");
    productTop.classList.add("product-top");
    var productTitle = document.createElement("h2");
    productTitle.classList.add("product-title");
    productTitle.textContent = element["name"];
    var label = document.createElement("span");
    label.classList.add("label");
    var productDesc = document.createElement("p");
    productDesc.classList.add("product-desc");
    productDesc.textContent = element["description"];
    var productSpecs = document.createElement("dl");
    productSpecs.classList.add("product-specs");

    for (var spec of ["sku", "rating", "weight"]) {
      var div = document.createElement("div");
      var dt = document.createElement("dt");
      var dd = document.createElement("dd");

      if (spec == "sku") {
        dt.textContent = "SKU";
        dd.textContent = element["sku"];
      }

      if (spec == "rating") {
        dt.textContent = "Rating";
        dd.textContent = `${element["rating_average"]} / 5 (${element["rating_count"]})`;
      }

      if (spec == "weight") {
        dt.textContent = "Weight";
        dd.textContent = element["weight"];
      }
      div.appendChild(dt);
      div.appendChild(dd);
      productSpecs.appendChild(div);
    }

    var productSide = document.createElement("div");
    productSide.classList.add("product-side");
    var price = document.createElement("p");
    price.classList.add("price");

    if (element["sale_price"] == null) {
      price.textContent = `$${element["price"]}`;
    } else {
      var sale = document.createElement("span");
      sale.classList.add("sale");
      sale.textContent = `$${element["sale_price"]}`;
      var oldPrice = document.createElement("span");
      oldPrice.classList.add("old-price");
      oldPrice.textContent = `$${element["price"]}`;
      price.appendChild(sale);
      price.appendChild(oldPrice);

      if (element["is_featured"]) {
        label.classList.add("label-featured");
      } else {
        label.classList.add("label-sale");
      }
      label.textContent = `-${100 - (element["sale_price"] / element["price"] * 100).toFixed(0)}%`;
    }

    if (element["is_featured"]) {
      label.classList.add("label-featured");
      product.classList.add("featured");
      label.textContent = "Featured";
    }

    var stock = document.createElement("p");
    stock.classList.add("stock");
    if (element["stock_quantity"] < element["min_stock_level"]) {
      stock.classList.add("low");
      stock.textContent = `Low stock · ${element["stock_quantity"]} pcs`;
      product.classList.add("low-stock");
    } else {
      stock.classList.add("in-stock");
      stock.textContent = `In stock · ${element["stock_quantity"]} pcs`;
    }

    var button = document.createElement("button");
    button.classList.add("btn");
    button.textContent = "Add to wishlist";
    button.classList.add("btn-primary");

    product.appendChild(productThumb);
    product.appendChild(productInfo);
    product.appendChild(productSide);

    productInfo.appendChild(productTop);
    productTop.appendChild(productTitle);
    productTop.appendChild(label);

    productInfo.appendChild(productDesc);
    productInfo.appendChild(productSpecs);

    productSide.appendChild(price);
    productSide.appendChild(stock);
    productSide.appendChild(button);

    list.appendChild(product);
  }
}

logoutButton.addEventListener('click', () => {
  const token = localStorage.removeItem("token");
  window.location.href = "/login.html";
});
// === AI-GENERATED START: Prev/Next button listeners & initial page load ===
prevButton.addEventListener("click", () => {
  if (currentPage > 1) {
    loadPage(currentPage - 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
});

nextButton.addEventListener("click", () => {
  loadPage(currentPage + 1);
  window.scrollTo({ top: 0, behavior: "smooth" });
});

await loadPage(currentPage);
// === AI-GENERATED END ===