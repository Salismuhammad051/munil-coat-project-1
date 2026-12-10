/* MUNIL COAT homepage – content is rendered from data.js / gallery-data.js */
const $ = id => document.getElementById(id), e = MUNIL.esc, C = MUNIL.company;

/* Navigation */
const mb = $("menuBtn"), nl = $("navLinks");
mb.addEventListener("click", () => { const o = nl.classList.toggle("open"); mb.setAttribute("aria-expanded", String(o)); });
nl.querySelectorAll("a").forEach(a => a.addEventListener("click", () => { nl.classList.remove("open"); mb.setAttribute("aria-expanded", "false"); }));

/* Leadership (no leadership photographs exist in the profile – initials avatars used) */
$("leaders").innerHTML = MUNIL.leadership.map(l => `<article class="leader-card"><div class="avatar" aria-hidden="true">${e(l.name.replace(/^(Arc\.|Mr\.|Mrs\.)\s*/, "").split(" ").map(w => w[0]).slice(0, 2).join(""))}</div>
  <h3>${e(l.name)}</h3><p class="role">${e(l.role)}</p><p>${e(l.bio)}</p></article>`).join("");

/* Products teaser */
$("productGrid").innerHTML = MUNIL.products.map(p => `<article class="product-card"><div class="product-image">${p.image ? `<img src="${p.image}" alt="${e(p.name)}" loading="lazy">` : `<div class="ph-tile"><span>MUNIL</span><b>${e(p.name.replace("MUNIL ", ""))}</b><small>Product photo coming soon</small></div>`}</div>
  <div class="product-body"><span class="product-badge">${e(p.category)}</span><h3>${e(p.name)}</h3>
  <p class="product-meta">${Object.keys(p.prices).join(" / ") || "Contact for pack sizes"}</p>${p.contactOnly ? `<p class="product-price"><strong>Price on request</strong></p>` : `<p class="product-price"><small>From</small> <strong>${MUNIL.fmt(MUNIL.minPrice(p))}</strong></p>`}
  <a class="btn primary" href="shop.html">${p.contactOnly ? "Request a Quote" : "Choose &amp; Order"}</a></div></article>`).join("");

/* Colour explorer */
$("colourFamilies").innerHTML = MUNIL.colourFamilies.map(f => `<div class="cf"><span>${e(f.family)}</span><div class="cf-row">${f.colours.map(([n, h]) =>
  `<button type="button" class="swatch" style="background:${h}" data-hex="${h}" data-name="${e(n)}" aria-label="Preview ${e(n)}"><i>${e(n)}</i></button>`).join("")}</div></div>`).join("");
$("colourFamilies").addEventListener("click", ev => {
  const b = ev.target.closest(".swatch"); if (!b) return;
  $("roomPreview").style.background = b.dataset.hex; $("selectedColour").textContent = b.dataset.name;
  try { localStorage.setItem("munil-pref-colour", b.dataset.name); } catch { /* ignore */ }
});

/* Gallery with tabs, load-more and lightbox */
const G = MUNIL_GALLERY, CATS = MUNIL.galleryCategories, PAGE = 24;
let gcat = "all", shown = PAGE, lbList = [], lbIdx = 0;
const caption = g => `${g.a} – ${CATS[g.c]}`;
$("galleryTabs").innerHTML = Object.entries(CATS).filter(([k]) => k === "all" || G.some(g => g.c === k)).map(([k, v]) => `<button class="filter${k === gcat ? " active" : ""}" data-cat="${k}">${e(v)}</button>`).join("");
function renderGallery() {
  lbList = G.filter(g => gcat === "all" || g.c === gcat);
  $("galleryGrid").innerHTML = lbList.slice(0, shown).map((g, i) => `<button class="g-item" data-i="${i}" aria-label="Open photo: ${e(g.a)}"><img src="images/gallery/t-${g.f}" width="${g.w}" height="${g.h}" alt="${e(g.a)}" loading="lazy"></button>`).join("");
  $("galleryMore").hidden = shown >= lbList.length;
  $("galleryCount").textContent = `Showing ${Math.min(shown, lbList.length)} of ${lbList.length} photos`;
}
$("galleryTabs").addEventListener("click", ev => { const b = ev.target.closest("[data-cat]"); if (!b) return; gcat = b.dataset.cat; shown = PAGE; $("galleryTabs").querySelectorAll(".filter").forEach(x => x.classList.toggle("active", x === b)); renderGallery(); });
$("galleryMore").onclick = () => { shown += PAGE; renderGallery(); };
$("galleryGrid").addEventListener("click", ev => { const b = ev.target.closest(".g-item"); if (b) openLb(+b.dataset.i); });
function openLb(i) {
  lbIdx = (i + lbList.length) % lbList.length; const g = lbList[lbIdx];
  $("lbImg").src = `images/gallery/${g.f}`; $("lbImg").alt = g.a; $("lbCap").textContent = `${caption(g)}  (${lbIdx + 1}/${lbList.length})`;
  $("lightbox").hidden = false; $("lbClose").focus();
}
$("lbClose").onclick = () => { $("lightbox").hidden = true; };
$("lbPrev").onclick = () => openLb(lbIdx - 1); $("lbNext").onclick = () => openLb(lbIdx + 1);
$("lightbox").addEventListener("click", ev => { if (ev.target === $("lightbox")) $("lightbox").hidden = true; });
document.addEventListener("keydown", ev => { if ($("lightbox").hidden) return; if (ev.key === "Escape") $("lightbox").hidden = true; if (ev.key === "ArrowLeft") openLb(lbIdx - 1); if (ev.key === "ArrowRight") openLb(lbIdx + 1); });
renderGallery();

/* Services + feature photos */
$("serviceGrid").innerHTML = MUNIL.services.map(([i, t, d]) => `<article class="service-card"><div class="service-icon">${i}</div><h3>${e(t)}</h3><p>${e(d)}</p><a href="#quote">Request a Quote →</a></article>`).join("");
const pick = (c, n) => G.filter(g => g.c === c && g.w > g.h).slice(0, n).map(g => `<figure><img src="images/gallery/${g.f}" alt="${e(g.a)}" loading="lazy"><figcaption>${e(g.a)}</figcaption></figure>`).join("");
$("archPhotos").innerHTML = pick("arch", 3); $("paintPhotos").innerHTML = pick("ext", 3);

/* Locations */
$("branchGrid").innerHTML = MUNIL.branches.map(b => `<article class="branch-card"><span class="product-badge">${e(b.city)}</span><h3>${e(b.name)}</h3><p>${e(b.address)}</p>
  <a class="btn outline" target="_blank" rel="noopener" href="${MUNIL.mapLink(b.address)}">Get Directions</a></article>`).join("");

/* Contact details */
$("contactLinks").innerHTML = `<div class="info-block"><strong>Telephone</strong>${C.phones.map(p => `<p><a href="tel:${p.tel}">${p.show}</a></p>`).join("")}</div>
  <div class="info-block"><strong>WhatsApp (orders)</strong><p><a href="${MUNIL.wa("Hello MUNIL COAT, I have an enquiry.")}" target="_blank" rel="noopener">${C.whatsappDisplay}</a></p></div>
  <div class="info-block"><strong>Email</strong>${C.emails.map(m => `<p><a href="mailto:${m}">${m}</a></p>`).join("")}</div>`;

/* FAQ */
$("faqList").innerHTML = MUNIL.faqs.map(([q, a]) => `<details><summary>${e(q)}</summary><p>${e(a)}</p></details>`).join("");

/* Paint quantity calculator – coverage is user-editable; it is an estimate only */
$("calcForm").addEventListener("submit", ev => {
  ev.preventDefault();
  const area = +$("calcArea").value, coats = +$("calcCoats").value, cov = +$("calcCov").value;
  if (!(area > 0 && coats > 0 && cov > 0)) { $("calcOut").textContent = "Please enter valid positive numbers."; return; }
  const litres = (area * coats) / cov; let n20 = Math.floor(litres / 20), n4 = Math.ceil((litres - n20 * 20) / 4);
  if (n4 === 5) { n20++; n4 = 0; }
  $("calcOut").innerHTML = `Estimated paint needed: <strong>${litres.toFixed(1)} litres</strong>. Suggested packs: <strong>${n20} × 20 L</strong>${n4 ? ` and <strong>${n4} × 4 L</strong>` : ""}. <small>Estimate only – coverage varies by surface and product. Confirm with our sales team.</small>`;
});

/* Enquiry forms → WhatsApp or e-mail (no server needed) */
document.querySelectorAll("form[data-form]").forEach(f => {
  const build = () => {
    const d = new FormData(f); const L = [`MUNIL COAT – ${f.dataset.form.toUpperCase()}`, ""];
    for (const [k, v] of d) if (String(v).trim()) L.push(`${f.querySelector(`[name="${k}"]`).closest("label").firstChild.textContent.trim()}: ${String(v).trim()}`);
    return L.join("\n");
  };
  f.addEventListener("submit", ev => {
    ev.preventDefault(); const via = ev.submitter && ev.submitter.dataset.via, msg = build();
    if (via === "mail") location.href = `mailto:${C.emails[0]}?subject=${encodeURIComponent("MUNIL COAT – " + f.dataset.form)}&body=${encodeURIComponent(msg)}`;
    else window.open(MUNIL.wa(msg), "_blank", "noopener,noreferrer");
    const s = f.querySelector(".form-status"); if (s) s.textContent = "Your enquiry has been prepared. Please complete sending in WhatsApp or your email app.";
    MunilCart.trackEvent("generate_lead", { method: via || "whatsapp", form: f.dataset.form });
  });
});
