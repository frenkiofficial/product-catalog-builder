// Built by @frenkiofficial — https://github.com/frenkiofficial

// Product catalog builder — pure logic first, DOM wiring at the bottom.
// The pure functions (ct*) are tested by smoke-test.js in Node;
// the DOM part only runs in a browser.

function ctRound2(n) {
  return Math.round(n * 100) / 100;
}

function ctMoney(n) {
  return "$" + Number(n).toFixed(2);
}

// Whole-number discount percent, or 0 when there is no markdown.
function ctDiscountPercent(p) {
  if (!p.compareAt || p.compareAt <= p.price) return 0;
  return Math.round((p.compareAt - p.price) / p.compareAt * 100);
}

// "in" = more than 5 in stock, "low" = 1–5, "out" = none left.
function ctStockStatus(p) {
  if (p.stock <= 0) return "out";
  if (p.stock <= 5) return "low";
  return "in";
}

function ctStockLabel(p) {
  var s = ctStockStatus(p);
  if (s === "out") return "Out of stock";
  if (s === "low") return "Low stock · " + p.stock + " left";
  return "In stock · " + p.stock + " left";
}

// Total retail value of everything on the shelf (price x stock).
function ctCatalogValue(products) {
  var total = 0;
  products.forEach(function (p) { total += p.price * p.stock; });
  return ctRound2(total);
}

function ctAveragePrice(products) {
  if (!products.length) return 0;
  var sum = 0;
  products.forEach(function (p) { sum += p.price; });
  return ctRound2(sum / products.length);
}

function ctLowStockCount(products) {
  var n = 0;
  products.forEach(function (p) { if (ctStockStatus(p) === "low") n++; });
  return n;
}

function ctOutOfStockCount(products) {
  var n = 0;
  products.forEach(function (p) { if (ctStockStatus(p) === "out") n++; });
  return n;
}

// Filter by name search (case-insensitive) and category chip.
function ctFilterProducts(products, query, category) {
  var q = (query || "").trim().toLowerCase();
  return products.filter(function (p) {
    var matchesQuery = !q || p.name.toLowerCase().indexOf(q) !== -1;
    var matchesCategory = !category || category === "All" || p.category === category;
    return matchesQuery && matchesCategory;
  });
}

// Returns a new sorted array; never mutates the input.
function ctSortProducts(products, sortKey) {
  var list = products.slice();
  if (sortKey === "price-asc") list.sort(function (a, b) { return a.price - b.price; });
  else if (sortKey === "price-desc") list.sort(function (a, b) { return b.price - a.price; });
  else if (sortKey === "rating") list.sort(function (a, b) { return b.rating - a.rating; });
  else if (sortKey === "name") list.sort(function (a, b) { return a.name.localeCompare(b.name); });
  else list.sort(function (a, b) { // "featured": featured first, then highest rated
    if (a.featured !== b.featured) return a.featured ? -1 : 1;
    return b.rating - a.rating;
  });
  return list;
}

// Ready-to-paste listing text for a marketplace or social post.
function ctFormatListing(p) {
  var lines = [];
  lines.push(p.name + " — " + p.category);
  lines.push(ctMoney(p.price) + (p.compareAt > p.price ? " (was " + ctMoney(p.compareAt) + ", save " + ctDiscountPercent(p) + "%)" : ""));
  lines.push("Sizes: " + p.sizes.join(", "));
  lines.push("Stock: " + (p.stock > 0 ? p.stock + " available" : "sold out"));
  lines.push("Rating: " + p.rating.toFixed(1) + " / 5");
  lines.push("");
  lines.push(p.description);
  return lines.join("\n");
}

// Stars for a 1–5 rating, e.g. 4.5 -> "★★★★½".
function ctStars(rating) {
  var full = Math.floor(rating);
  var half = rating - full >= 0.5;
  var s = "";
  for (var i = 0; i < full; i++) s += "★";
  if (half) s += "½";
  for (var j = s.length; j < 5; j++) s += "☆";
  return s;
}

// Validate the add-product form. Returns "" when valid, else an error message.
function ctValidateProduct(name, price, stock, rating) {
  if (!name || !name.trim()) return "Product name is required.";
  if (!(price > 0)) return "Price must be more than $0.";
  if (!(stock >= 0)) return "Stock cannot be negative.";
  if (rating < 1 || rating > 5) return "Rating must be between 1 and 5.";
  return "";
}

if (typeof document !== "undefined") {
  var ctProducts = JSON.parse(JSON.stringify(CATALOG_DATA.products));
  var ctQuery = "";
  var ctCategory = "All";
  var ctSort = "featured";
  var ctSelectedId = null;

  function ctEl(id) { return document.getElementById(id); }

  function ctRenderStats() {
    ctEl("stat-total").textContent = ctProducts.length;
    ctEl("stat-value").textContent = ctMoney(ctCatalogValue(ctProducts));
    ctEl("stat-avg").textContent = ctMoney(ctAveragePrice(ctProducts));
    ctEl("stat-low").textContent = ctLowStockCount(ctProducts);
    ctEl("stat-low-note").textContent = ctOutOfStockCount(ctProducts) + " out of stock";
  }

  function ctCardHtml(p) {
    var disc = ctDiscountPercent(p);
    var status = ctStockStatus(p);
    var badge = disc > 0 ? '<span class="badge-discount">−' + disc + '%</span>' : "";
    return '<article class="product-card" data-id="' + p.id + '">' +
      '<div class="card-top"><span class="card-category">' + p.category + '</span>' + badge + "</div>" +
      '<h3 class="card-name">' + p.name + "</h3>" +
      '<div class="card-price">' + ctMoney(p.price) +
        (p.compareAt > p.price ? ' <span class="compare-price">' + ctMoney(p.compareAt) + "</span>" : "") +
      "</div>" +
      '<div class="card-rating" title="Rated ' + p.rating.toFixed(1) + ' out of 5">' + ctStars(p.rating) +
        ' <span class="rating-num">' + p.rating.toFixed(1) + "</span></div>" +
      '<div class="card-sizes">Sizes: ' + p.sizes.join(" · ") + "</div>" +
      '<div class="card-bottom"><span class="stock stock-' + status + '">' + ctStockLabel(p) + "</span>" +
      '<button class="btn-star' + (p.featured ? " active" : "") + '" data-featured="' + p.id + '" title="Toggle featured">' +
        (p.featured ? "★ Featured" : "☆ Feature") + "</button></div>" +
      "</article>";
  }

  function ctRenderGrid() {
    var list = ctSortProducts(ctFilterProducts(ctProducts, ctQuery, ctCategory), ctSort);
    var grid = ctEl("product-grid");
    if (!list.length) {
      grid.innerHTML = '<p class="empty">No products match. Try a different search or category.</p>';
    } else {
      grid.innerHTML = list.map(ctCardHtml).join("");
    }
    ctEl("result-count").textContent = list.length + " of " + ctProducts.length + " products";
    grid.querySelectorAll(".product-card").forEach(function (card) {
      card.addEventListener("click", function (e) {
        if (e.target.closest("[data-featured]")) return;
        ctSelect(card.getAttribute("data-id"));
      });
    });
    grid.querySelectorAll("[data-featured]").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        var p = ctProducts.find(function (x) { return x.id === btn.getAttribute("data-featured"); });
        if (p) { p.featured = !p.featured; ctRenderAll(); }
      });
    });
  }

  function ctSelect(id) {
    ctSelectedId = id;
    var p = ctProducts.find(function (x) { return x.id === id; });
    var panel = ctEl("detail-panel");
    if (!p) { panel.innerHTML = '<p class="empty">Click a product card to see its full details here.</p>'; return; }
    var disc = ctDiscountPercent(p);
    panel.innerHTML =
      '<span class="card-category">' + p.category + "</span>" +
      "<h2>" + p.name + "</h2>" +
      '<div class="detail-price">' + ctMoney(p.price) +
        (p.compareAt > p.price ? ' <span class="compare-price">' + ctMoney(p.compareAt) + '</span> <span class="badge-discount">Save ' + disc + '%</span>' : "") +
      "</div>" +
      '<div class="card-rating">' + ctStars(p.rating) + ' <span class="rating-num">' + p.rating.toFixed(1) + " / 5</span></div>" +
      "<p>" + p.description + "</p>" +
      "<p><strong>Sizes:</strong> " + p.sizes.join(", ") + "</p>" +
      '<p><strong>Stock:</strong> <span class="stock stock-' + ctStockStatus(p) + '">' + ctStockLabel(p) + "</span></p>" +
      '<p><strong>Featured:</strong> ' + (p.featured ? "Yes — shown first" : "No") + "</p>" +
      '<button class="btn btn-primary" id="copy-listing">Copy product listing</button>' +
      ' <span id="copy-msg" class="copy-msg"></span>';
    ctEl("copy-listing").addEventListener("click", function () {
      var text = ctFormatListing(p);
      var msg = ctEl("copy-msg");
      function done() { msg.textContent = "Listing copied to clipboard."; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () { msg.textContent = "Copy failed — select the text manually."; });
      } else {
        var ta = document.createElement("textarea");
        ta.value = text; document.body.appendChild(ta); ta.select();
        try { document.execCommand("copy"); done(); } catch (err) { msg.textContent = "Copy failed — select the text manually."; }
        document.body.removeChild(ta);
      }
    });
    document.querySelectorAll(".product-card").forEach(function (c) {
      c.classList.toggle("selected", c.getAttribute("data-id") === id);
    });
  }

  function ctRenderChips() {
    var wrap = ctEl("category-chips");
    var cats = ["All"].concat(CATALOG_DATA.categories);
    wrap.innerHTML = cats.map(function (c) {
      return '<button class="chip' + (ctCategory === c ? " active" : "") + '" data-cat="' + c + '">' + c + "</button>";
    }).join("");
    wrap.querySelectorAll(".chip").forEach(function (chip) {
      chip.addEventListener("click", function () { ctCategory = chip.getAttribute("data-cat"); ctRenderAll(); });
    });
  }

  function ctRenderAll() {
    ctRenderStats(); ctRenderChips(); ctRenderGrid();
    if (ctSelectedId) ctSelect(ctSelectedId);
  }

  ctEl("search").addEventListener("input", function (e) { ctQuery = e.target.value; ctRenderGrid(); });
  ctEl("sort").addEventListener("change", function (e) { ctSort = e.target.value; ctRenderGrid(); });

  ctEl("add-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var name = ctEl("f-name").value;
    var category = ctEl("f-category").value;
    var price = parseFloat(ctEl("f-price").value);
    var compareAt = parseFloat(ctEl("f-compare").value) || price;
    var stock = parseInt(ctEl("f-stock").value, 10);
    var rating = parseFloat(ctEl("f-rating").value);
    var sizes = ctEl("f-sizes").value.split(",").map(function (s) { return s.trim(); }).filter(Boolean);
    var err = ctValidateProduct(name, price, stock, rating);
    var msg = ctEl("form-msg");
    if (err) { msg.textContent = err; return; }
    ctProducts.push({
      id: "custom-" + Date.now(), name: name.trim(), category: category,
      price: ctRound2(price), compareAt: ctRound2(compareAt), stock: stock,
      rating: rating, sizes: sizes.length ? sizes : ["One size"],
      featured: false, description: "Added by the shop owner — edit the description in the catalog file."
    });
    msg.textContent = "Added “" + name.trim() + "” to the catalog.";
    e.target.reset();
    ctRenderAll();
  });

  ctEl("load-sample").addEventListener("click", function () {
    ctProducts = JSON.parse(JSON.stringify(CATALOG_DATA.products));
    ctSelectedId = null;
    ctEl("detail-panel").innerHTML = '<p class="empty">Click a product card to see its full details here.</p>';
    ctRenderAll();
  });
  ctEl("clear-all").addEventListener("click", function () {
    ctProducts = [];
    ctSelectedId = null;
    ctEl("detail-panel").innerHTML = '<p class="empty">Click a product card to see its full details here.</p>';
    ctRenderAll();
  });

  ctRenderAll();
}
