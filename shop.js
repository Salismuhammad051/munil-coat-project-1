/* MUNIL COAT shop – products come from data.js */
const $ = id => document.getElementById(id), e = MUNIL.esc;
const PRODUCTS = MUNIL.products;
let cat = "All";

const thumb = p => p.image
  ? `<img src="${p.image}" alt="${e(p.name)}" loading="lazy">`
  : `<div class="ph-tile" role="img" aria-label="${e(p.name)}"><span>MUNIL</span><b>${e(p.name.replace("MUNIL ", ""))}</b><small>Product photo coming soon</small></div>`;

function renderFilters() {
  const cats = ["All", ...new Set(PRODUCTS.map(p => p.category))];
  $("filters").innerHTML = cats.map(c => `<button class="filter${c === cat ? " active" : ""}" data-filter="${e(c)}">${e(c)}</button>`).join("");
}
function renderProducts() {
  const term = ($("search").value || "").toLowerCase().trim();
  const list = PRODUCTS.filter(p => p.name.toLowerCase().includes(term) && (cat === "All" || p.category === cat));
  $("noResults").hidden = list.length > 0;
  $("products").innerHTML = list.map(p => `<article class="product-card"><div class="product-image">${thumb(p)}</div>
    <div class="product-body"><span class="product-badge">${e(p.category)}</span><h3>${e(p.name)}</h3>
    <p class="product-meta">${e(p.finish)} · ${Object.keys(p.prices).join(" / ") || "Pack sizes on request"}${p.qualities ? " · Standard &amp; Premium" : ""}</p>
    ${p.contactOnly ? `<p class="product-price"><strong>Price on request</strong></p>` : `<p class="product-price"><small>From</small> <strong>${MUNIL.fmt(MUNIL.minPrice(p))}</strong></p>`}
    <div class="product-actions">${p.contactOnly ? "" : `<button class="btn primary" data-view="${p.id}">Choose &amp; Order</button>`}
    <a class="btn ${p.contactOnly ? "primary" : "outline"}" target="_blank" rel="noopener" href="${MUNIL.wa(`Hello MUNIL COAT, please send me a quote for ${p.name} (bulk / large quantity).`)}">Request a Quote</a></div></div></article>`).join("");
}
function renderCompare() {
  const sizes = ["4 Litres", "18 Litres", "20 Litres"];
  const cell = (p, s) => { const v = p.prices[s]; if (v == null) return "—"; return typeof v === "number" ? MUNIL.fmt(v) : `Std ${MUNIL.fmt(v.Standard)}<br>Prem ${MUNIL.fmt(v.Premium)}`; };
  $("compareBody").innerHTML = PRODUCTS.map(p => `<tr><th scope="row">${e(p.name)}</th><td>${e(p.finish)}</td><td>${cell(p, sizes[0])}</td><td>${cell(p, sizes[1])}</td><td>${p.qualities ? "Standard / Premium" : "Single quality"}</td></tr>`).join("");
}

function openProduct(id) {
  const p = PRODUCTS.find(x => x.id === id); if (!p) return;
  const sizes = Object.keys(p.prices);
  const pref = (() => { try { return localStorage.getItem("munil-pref-colour") || ""; } catch { return ""; } })();
  const swatches = p.fixedColour ? "" : MUNIL.colourFamilies.map(f => `<div class="cf"><span>${e(f.family)}</span><div class="cf-row">${f.colours.map(([n, h]) =>
    `<button type="button" class="swatch pick${n === pref ? " sel" : ""}" style="background:${h}" data-name="${e(n)}" title="${e(n)}" aria-label="${e(n)}"></button>`).join("")}</div></div>`).join("");
  $("productDetails").innerHTML = `<div class="detail-layout"><div class="detail-image">${thumb(p)}</div><div class="detail-info">
    <span class="product-badge">${e(p.category)}</span><h2 id="detailTitle">${e(p.name)}</h2><p class="detail-desc">${e(p.description)}</p>
    <label for="paintSize">Size</label><select id="paintSize">${sizes.map(s => `<option>${e(s)}</option>`).join("")}</select>
    ${p.qualities ? `<label for="paintQuality">Quality</label><select id="paintQuality">${p.qualities.map(q => `<option>${e(q)}</option>`).join("")}</select>` : ""}
    <label>Colour ${p.fixedColour ? "" : "<small>(suggested – subject to availability)</small>"}</label>
    ${p.fixedColour ? `<p><strong>${e(p.fixedColour)}</strong></p>` : `<div class="colour-picker">${swatches}</div>
      <p class="pick-line">Selected: <strong id="pickName">${e(pref || "None yet – confirm with sales team")}</strong></p>
      <input id="customColour" type="text" maxlength="60" placeholder="Or type a custom colour / colour code">
      <small class="hint">Not every product is available in every colour. Our team will confirm availability.</small>`}
    <label for="paintQty">Quantity</label><input id="paintQty" type="number" min="1" max="100" value="1">
    <p class="live-price" id="livePrice" aria-live="polite"></p>
    <button class="btn primary full-width" id="addSelected">Add to Cart</button></div></div>`;
  let colour = p.fixedColour || pref;
  const price = () => MUNIL.price(p, $("paintSize").value, p.qualities ? $("paintQuality").value : undefined);
  const upd = () => { const u = price(), q = +$("paintQty").value || 1; $("livePrice").innerHTML = u == null ? "" : `Unit price: <strong>${MUNIL.fmt(u)}</strong> · Subtotal: <strong>${MUNIL.fmt(u * q)}</strong>`; };
  ["paintSize", "paintQuality", "paintQty"].forEach(i => $(i) && $(i).addEventListener("input", upd)); upd();
  $("productDetails").querySelectorAll(".pick").forEach(b => b.onclick = () => {
    colour = b.dataset.name; $("customColour").value = "";
    $("productDetails").querySelectorAll(".pick").forEach(x => x.classList.toggle("sel", x === b)); $("pickName").textContent = colour;
  });
  if ($("customColour")) $("customColour").addEventListener("input", ev => { if (ev.target.value.trim()) { colour = "Custom: " + ev.target.value.trim(); $("pickName").textContent = colour; $("productDetails").querySelectorAll(".pick").forEach(x => x.classList.remove("sel")); } });
  $("addSelected").onclick = () => {
    const qty = Number($("paintQty").value);
    if (!Number.isInteger(qty) || qty < 1 || qty > 100) { alert("Please enter a quantity between 1 and 100."); return; }
    const label = !colour ? "" : (p.fixedColour || colour.startsWith("Custom:")) ? colour : `${colour} (suggested – subject to availability)`;
    MunilCart.add(p, qty, { size: $("paintSize").value, quality: p.qualities ? $("paintQuality").value : "", colour: label, unit: price() });
    MunilCart.trackAddToCart(p.name, qty);
    $("productModal").hidden = true; MunilCart.open();
  };
  $("productModal").hidden = false; $("closeProduct").focus();
}

$("products").addEventListener("click", ev => { const b = ev.target.closest("[data-view]"); if (b) openProduct(b.dataset.view); });
$("filters").addEventListener("click", ev => { const b = ev.target.closest("[data-filter]"); if (!b) return; cat = b.dataset.filter; renderFilters(); renderProducts(); });
$("search").addEventListener("input", renderProducts);
$("closeProduct").onclick = () => { $("productModal").hidden = true; };
$("productModal").addEventListener("click", ev => { if (ev.target === $("productModal")) $("productModal").hidden = true; });
document.addEventListener("keydown", ev => { if (ev.key === "Escape") $("productModal").hidden = true; });
const mb = $("menuBtn"), nl = $("navLinks");
mb.addEventListener("click", () => { const o = nl.classList.toggle("open"); mb.setAttribute("aria-expanded", String(o)); });
renderFilters(); renderProducts(); renderCompare();
