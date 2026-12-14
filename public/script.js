// Base URL: https://http-api-1.zavhorodnii.org
// Docs:     https://http-api-1.zavhorodnii.org/doc

var list = document.querySelector(".product-list");
var request = await fetch("https://http-api-1.zavhorodnii.org/api/products?page=1&limit=100");
var response = (await request.json());
function addElements(data) {
  for (const element of data) {
    /* 
    <li class="product featured">
          <div class="product-thumb"></div>
          <div class="product-info">
            <div class="product-top">
              <h2 class="product-title">TechPro Laptop Pro</h2>
              <span class="label label-featured">Featured</span>
            </div>
            <p class="product-desc">High-performance laptop with 16GB RAM and 512GB SSD</p>
            <dl class="product-specs">
              <div><dt>SKU</dt><dd>TP-LP-001</dd></div>
              <div><dt>Rating</dt><dd>4.6 / 5 (128)</dd></div>
              <div><dt>Weight</dt><dd>4.5 kg</dd></div>
            </dl>
          </div>
          <div class="product-side">
            <p class="price">
              <span class="sale">$1,199.99</span>
              <span class="old-price">$1,299.99</span>
            </p>
            <p class="stock in-stock">In stock · 25 pcs</p>
            <button type="button" class="btn btn-primary">Add to wishlist</button>
          </div>
        </li>
    */
    var product = document.createElement("li")
    product.classList.add("product");
    var productThumb = document.createElement("div")
    productThumb.classList.add("product-thumb");
    var productInfo = document.createElement("div")
    productInfo.classList.add("product-info");
    var productTop = document.createElement("div")
    productTop.classList.add("product-top")
    var productTitle = document.createElement("h2")
    productTitle.classList.add("product-title")
    productTitle.textContent = element["name"]
    var label = document.createElement("span")
    label.classList.add("label")
    var productDesc = document.createElement("p")
    productDesc.classList.add("product-desc")
    productDesc.textContent = element["description"]
    var productSpecs = document.createElement("dl")
    productSpecs.classList.add("product-specs")
    for(var spec of ["sku", "rating", "weight"]) {
      var div = document.createElement("div");
      var dt = document.createElement("dt");
      var dd = document.createElement("dd");
      
      if (spec == "sku") {
        dt.textContent = "SKU"
        dd.textContent = element["sku"]
      }

      if (spec == "rating") {
        dt.textContent = "Rating"
        dd.textContent = `${element["rating_average"]} / 5 (${element["rating_count"]})`
      }

      if (spec == "weight") {
        dt.textContent = "Weight"
        dd.textContent = element["weight"]
      }
      div.appendChild(dt)
      div.appendChild(dd)
      productSpecs.appendChild(div)
    }
    var productSide = document.createElement("div")
    productSide.classList.add("product-side");
    var price = document.createElement("p")
    price.classList.add("price");
    if (element["sale_price"] == null) {
      price.textContent = `$${element["price"]}`
    } else {
      var sale = document.createElement("span")
      sale.classList.add("sale")
      sale.textContent = `$${element["sale_price"]}`
      var oldPrice = document.createElement("span")
      oldPrice.classList.add("old-price")
      oldPrice.textContent = `$${element["price"]}`
      price.appendChild(sale)
      price.appendChild(oldPrice)

      if (element["is_featured"]) {
        label.classList.add("label-featured")
      } else {
        label.classList.add("label-sale")
      }
      label.textContent = `-${100 - (element["sale_price"] / element["price"] * 100).toFixed(0)}%`
    }
    if (element["is_featured"]) {
      label.classList.add("label-featured")
      product.classList.add("featured")
      label.textContent = "Featured"
    }
    var stock = document.createElement("p")
    stock.classList.add("stock")
    if (element["stock_quantity"] < element["min_stock_level"]) {
      stock.classList.add("low")
      stock.textContent = `Low stock · ${element["stock_quantity"]} pcs`
      product.classList.add("low-stock")
    } else {
      stock.classList.add("in-stock")
      stock.textContent = `In stock · ${element["stock_quantity"]} pcs`
    }
    var button = document.createElement("button")
    button.classList.add("btn")
    button.textContent = "Add to wishlist"
    button.classList.add("btn-primary")

    product.appendChild(productThumb)
    product.appendChild(productInfo)
    product.appendChild(productSide)

    productInfo.appendChild(productTop)
    productTop.appendChild(productTitle)
    productTop.appendChild(label)

    productInfo.appendChild(productDesc)
    productInfo.appendChild(productSpecs)

    productSide.appendChild(price)
    productSide.appendChild(stock)
    productSide.appendChild(button)

    list.appendChild(product)
  }
}
addElements(response["data"])
var paginationResp = response["pagination"];
var nextButton = document.querySelector("#next")
var prevButton = document.querySelector("#prev")
var pagesCount = document.querySelector("#info")
nextButton.addEventListener('click', (async) => {
  list.remove()
})
nextButton.disabled = !paginationResp["hasNext"]
prevButton.disabled = !paginationResp["hasPrev"]
pagesCount.textContent = `${paginationResp["page"]} / ${paginationResp["totalPages"]}`

var statusEl = document.querySelector("#status")
statusEl.textContent = `Showing undefined of ${paginationResp["total"]} products`