/**
 * MUNIL COAT shared cart (index.html + shop.html). Enquiry-only: orders are sent via WhatsApp, no online payment.
 * Requires data.js.
 */
const MunilCart = {
  key: "munil-shared-cart-v2",
  get WHATSAPP_NUMBER() { return MUNIL.company.whatsapp; },

  getItems() {
    try { const d = JSON.parse(localStorage.getItem(this.key) || "[]"); return Array.isArray(d) ? d : []; }
    catch { return []; }
  },
  saveItems(items) {
    try { localStorage.setItem(this.key, JSON.stringify(items)); } catch { /* storage blocked */ }
    window.dispatchEvent(new Event("munil-cart-updated"));
  },
  // opts: {size, quality, colour, unit}
  add(product, qty = 1, opts = {}) {
    const items = this.getItems();
    const { size = "", quality = "", colour = "", unit = null } = opts;
    const hit = items.find(i => i.id === product.id && i.size === size && i.quality === quality && i.colour === colour);
    if (hit) hit.qty += qty; else items.push({ id: product.id, name: product.name, size, quality, colour, unit, qty });
    this.saveItems(items);
  },
  change(i, d) { const it = this.getItems(); if (!it[i]) return; it[i].qty += d; if (it[i].qty <= 0) it.splice(i, 1); this.saveItems(it); },
  remove(i) { const it = this.getItems(); it.splice(i, 1); this.saveItems(it); },
  clear() { this.saveItems([]); },
  count() { return this.getItems().reduce((t, i) => t + i.qty, 0); },
  total() { return this.getItems().reduce((t, i) => t + (i.unit || 0) * i.qty, 0); },

  buildWhatsAppMessage(notes = "") {
    const items = this.getItems(); if (!items.length) return null;
    const L = ["Hello MUNIL COAT,", "", "I would like to enquire about the following products:", ""];
    items.forEach((i, n) => {
      L.push(`${n + 1}. ${i.name}`, `   Size: ${i.size || "Not specified"}`);
      if (i.quality) L.push(`   Quality: ${i.quality}`);
      L.push(`   Colour: ${i.colour || "Not specified"}`, `   Quantity: ${i.qty}`);
      if (i.unit != null) L.push(`   Unit price: ${MUNIL.fmt(i.unit)}`, `   Subtotal: ${MUNIL.fmt(i.unit * i.qty)}`);
      L.push("");
    });
    L.push(`Total items: ${this.count()}`, `Total: ${MUNIL.fmt(this.total())}`, "");
    if (notes.trim()) L.push("Additional notes:", notes.trim(), "");
    L.push("Note: colours are suggestions subject to availability. Please confirm prices, availability, delivery and payment arrangements.", "", "Thank you.");
    return L.join("\n");
  },
  getWhatsAppLink(notes = "") {
    const m = this.buildWhatsAppMessage(notes); if (!m) return null;
    const n = this.WHATSAPP_NUMBER.replace(/\D/g, ""); if (n.length < 10) return null;
    return `https://wa.me/${n}?text=${encodeURIComponent(m)}`;
  },

  /* ---------- Analytics helpers (fire only if GA loaded) ---------- */
  trackEvent(name, params = {}) { if (typeof gtag === "function") gtag("event", name, params); },
  trackAddToCart(n, q = 1) { this.trackEvent("add_to_cart", { item_name: n, quantity: q, currency: "NGN" }); },
  trackBeginCheckout() { this.trackEvent("begin_checkout", { items: this.getItems().map(i => ({ item_name: i.name, quantity: i.qty })), total_items: this.count(), value: this.total(), currency: "NGN" }); },
  trackWhatsAppOrder() { this.trackEvent("generate_lead", { method: "whatsapp", total_items: this.count() }); },

  /* ---------- Shared cart UI (injected on every page) ---------- */
  open() { const o = document.getElementById("cartOverlay"); o.hidden = false; document.getElementById("closeCart").focus(); },
  close() { const o = document.getElementById("cartOverlay"); o.hidden = true; document.getElementById("orderConfirm").hidden = true; document.getElementById("cartActions").hidden = false; },
  render() {
    const $ = id => document.getElementById(id), items = this.getItems(), e = MUNIL.esc;
    document.querySelectorAll(".js-cart-count").forEach(n => n.textContent = this.count());
    $("orderConfirm").hidden = true; $("cartActions").hidden = false;
    const empty = !items.length;
    $("cartNotesSection").hidden = empty; $("whatsappOrderBtn").disabled = empty;
    $("cartItems").innerHTML = empty
      ? `<div class="empty-cart-state"><p>Your cart is empty.</p><p class="empty-hint">Browse our paints and add products to start an enquiry.</p></div>`
      : items.map((i, n) => `<div class="cart-item"><div class="cart-item-info"><strong>${e(i.name)}</strong>
          <p>${e(i.size || "Size not selected")}${i.quality ? " · " + e(i.quality) : ""} · ${e(i.colour || "Colour not selected")}</p>
          <p>${i.unit != null ? `${MUNIL.fmt(i.unit)} × ${i.qty} = <strong>${MUNIL.fmt(i.unit * i.qty)}</strong>` : `Quantity: ${i.qty}`}</p></div>
          <div class="cart-item-controls"><button data-act="dec" data-i="${n}" aria-label="Decrease quantity">−</button><button data-act="inc" data-i="${n}" aria-label="Increase quantity">+</button><button data-act="rm" data-i="${n}" class="remove-btn">Remove</button></div></div>`).join("");
    $("cartTotal").innerHTML = empty ? "" : `Total items: ${this.count()} · <strong>Estimated total: ${MUNIL.fmt(this.total())}</strong>`;
  },
  mountUI() {
    const wrap = document.createElement("div");
    wrap.innerHTML = `<div class="cart-overlay" id="cartOverlay" hidden><div class="cart-panel" role="dialog" aria-modal="true" aria-labelledby="cartTitle">
      <div class="cart-heading"><h2 id="cartTitle">Your Shopping Cart</h2><button id="closeCart" aria-label="Close cart">✕</button></div>
      <div id="cartItems"></div><p id="cartTotal" class="cart-total"></p>
      <div id="cartNotesSection" class="cart-notes-section" hidden><label for="cartNotes">Additional notes (optional)</label>
        <textarea id="cartNotes" rows="3" placeholder="e.g. Delivery location, preferred date, custom colour code…"></textarea></div>
      <p class="cart-note"><strong>This is an enquiry, not an online payment.</strong> Prices, colour availability, delivery and payment are confirmed by MUNIL COAT on WhatsApp. For bulk orders use <a href="index.html#quote">Request a Quote</a>.</p>
      <div class="cart-actions" id="cartActions"><button class="btn outline" id="clearCart">Clear Cart</button><button class="btn primary whatsapp-btn" id="whatsappOrderBtn" disabled>Send Order via WhatsApp</button></div>
      <div id="orderConfirm" class="order-confirm" hidden><h3>Confirm Your Enquiry</h3><div id="confirmSummary"></div>
        <p class="cart-note">This opens WhatsApp with your order details ready to send to MUNIL COAT.</p>
        <div class="cart-actions"><button class="btn outline" id="cancelConfirm">Cancel</button><button class="btn primary whatsapp-btn" id="confirmWhatsApp">Confirm &amp; Continue to WhatsApp</button></div></div>
    </div></div>`;
    document.body.append(wrap.firstElementChild);
    const $ = id => document.getElementById(id);
    document.addEventListener("click", ev => { if (ev.target.closest(".js-open-cart")) this.open(); });
    $("closeCart").onclick = () => this.close();
    $("cartOverlay").addEventListener("click", ev => { if (ev.target.id === "cartOverlay") this.close(); });
    document.addEventListener("keydown", ev => { if (ev.key === "Escape" && !$("cartOverlay").hidden) this.close(); });
    $("clearCart").onclick = () => { this.clear(); this.render(); };
    $("cartItems").addEventListener("click", ev => {
      const b = ev.target.closest("button[data-act]"); if (!b) return; const i = +b.dataset.i;
      ({ inc: () => this.change(i, 1), dec: () => this.change(i, -1), rm: () => this.remove(i) })[b.dataset.act](); this.render();
    });
    $("whatsappOrderBtn").onclick = () => {
      const items = this.getItems(); if (!items.length) return;
      $("confirmSummary").innerHTML = `<ul class="confirm-list">${items.map(i => `<li><strong>${MUNIL.esc(i.name)}</strong><br>${MUNIL.esc(i.size)}${i.quality ? " · " + MUNIL.esc(i.quality) : ""} · ${MUNIL.esc(i.colour || "Colour not specified")} · Qty: ${i.qty}${i.unit != null ? " · " + MUNIL.fmt(i.unit * i.qty) : ""}</li>`).join("")}</ul><p><strong>Estimated total: ${MUNIL.fmt(this.total())}</strong></p>`;
      $("cartActions").hidden = true; $("orderConfirm").hidden = false;
    };
    $("cancelConfirm").onclick = () => { $("orderConfirm").hidden = true; $("cartActions").hidden = false; };
    $("confirmWhatsApp").onclick = () => {
      const link = this.getWhatsAppLink($("cartNotes").value || "");
      if (!link) { alert("Unable to create WhatsApp link. Please check your cart and try again."); return; }
      this.trackBeginCheckout(); this.trackWhatsAppOrder(); window.open(link, "_blank", "noopener,noreferrer");
    };
    window.addEventListener("munil-cart-updated", () => this.render());
    window.addEventListener("storage", ev => { if (ev.key === this.key) this.render(); });
    this.render();
  }
};
document.addEventListener("DOMContentLoaded", () => MunilCart.mountUI());
