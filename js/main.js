/* main.js – satu blok per fitur */
const $ = (s, e = document) => e.querySelector(s);
const $$ = (s, e = document) => [...e.querySelectorAll(s)];

/* 1. Generator link WhatsApp: satu fungsi untuk semua tombol CTA */
function waLink(text) {
  const page = document.title.split(" – ")[0];
  return `https://wa.me/${SITE.wa}?text=${encodeURIComponent(text + "\n\n(Sent from website page: " + page + ")")}`;
}
function bindWA(root = document) {
  $$("[data-wa]", root).forEach(a => { a.href = waLink(a.dataset.wa); a.target = "_blank"; a.rel = "noopener"; });
}

/* 2. Dark mode (disimpan di localStorage) */
function setTheme(t) {
  document.documentElement.dataset.theme = t;
  try { localStorage.setItem("theme", t); } catch (e) {}
}
let saved = null;
try { saved = localStorage.getItem("theme"); } catch (e) {}
setTheme(saved || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));

/* 3. Navbar dan footer – sama di semua halaman */
const NAV = [["index.html", "Home"], ["products.html", "Products"], ["services.html", "Services"], ["articles.html", "Articles"], ["about.html", "About Us"], ["contact.html", "Contact"]];
function renderLayout() {
  const cur = location.pathname.split("/").pop() || "index.html";
  $("#site-header").innerHTML = `
  <header class="nav" id="nav">
    <a class="logo" href="index.html"><span class="logo-c"><b>LOGO</b><img src="assets/img/logo/logo.png" alt="${SITE.name} logo" onerror="this.remove()" onload="this.parentNode.classList.add('has');this.previousElementSibling.remove()"></span><span class="logo-t">${SITE.name}<small>Muria Coffee</small></span></a>
    <nav id="menu" aria-label="Main">${NAV.map(([h, t]) => `<a href="${h}" ${h === cur ? 'aria-current="page"' : ""}>${t}</a>`).join("")}<a class="btn primary menu-cta" data-wa="Hello, I would like to request a quotation.">Request a Quote</a></nav>
    <div class="tools">
      <button class="icon" id="theme" aria-label="Toggle dark mode">◐</button>
      <a class="btn primary sm" data-wa="Hello, I would like to request a quotation.">Request a Quote</a>
      <button class="icon burger" id="burger" aria-label="Open menu" aria-controls="menu" aria-expanded="false"><span></span></button>
    </div>
  </header>`;
  $("#site-footer").innerHTML = `
  <footer class="foot"><div class="wrap fgrid">
    <div><span class="logo-c lg"><b>LOGO</b><img src="assets/img/logo/logo.png" alt="${SITE.name} logo" onerror="this.remove()" onload="this.parentNode.classList.add('has');this.previousElementSibling.remove()"></span><h3>${SITE.legal}</h3><p>${SITE.address}</p><p><a href="tel:${SITE.phone.replace(/[^+\d]/g, "")}">${SITE.phone}</a><br><a href="mailto:${SITE.email}">${SITE.email}</a></p></div>
    <div><h4>Quick links</h4>${NAV.map(([h, t]) => `<a href="${h}">${t}</a>`).join("")}</div>
    <div><h4>Products</h4>${["Robusta","Arabica","Liberica"].map(v => `<a href="products.html">${v}</a>`).join("")}</div>
    <div><h4>Legal</h4><a href="purchase-terms.html">Purchase Terms</a><a href="privacy.html">Privacy</a></div>
  </div><p class="wrap copy">© ${new Date().getFullYear()} ${SITE.legal}. Kudus, Indonesia.</p></footer>
  <a class="wafab" data-wa="Hello, I have a question about your coffee." aria-label="Chat on WhatsApp">WhatsApp</a>`;
  $("#theme").onclick = () => setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
  const menu = $("#menu"), burger = $("#burger");
  const setMenu = open => {
    menu.classList.toggle("open", open);
    document.body.classList.toggle("menu-open", open);
    burger.setAttribute("aria-expanded", open);
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  burger.onclick = () => setMenu(!menu.classList.contains("open"));
  menu.onclick = e => { if (e.target.closest("a")) setMenu(false); };
  addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });
  matchMedia("(min-width:1081px)").addEventListener("change", () => setMenu(false));
  addEventListener("scroll", () => $("#nav").classList.toggle("small", scrollY > 40), { passive: true });
}

/* 4. Produk: render dari data.js + filter */
function renderProducts() {
  const grid = $("#product-grid"); if (!grid) return;
  const draw = f => {
    grid.innerHTML = PRODUCTS.filter(p => f === "all" || p.type === f).map(p => `
      <article class="card reveal"><div class="thumb"><div class="ph"><span>Image space</span></div><img src="assets/img/products/${p.id}-thumb.jpg" alt="${p.name}" loading="lazy" onerror="this.remove()"></div>${tags(p)}<h3>${p.name}</h3><p>${p.desc}</p>
      <div class="row"><a class="btn ghost sm" href="${p.url}">Details</a><a class="btn ghost sm" data-wa="Hello, I would like to request a sample and price for: ${p.name}.">Request sample</a></div></article>`).join("");
    bindWA(grid); observe();
  };
  $("#filters").innerHTML = ["all", "green", "roasted", "ground"].map(f => `<button class="chip" data-f="${f}">${f}</button>`).join("");
  $$(".chip").forEach(c => c.onclick = () => { $$(".chip").forEach(x => x.classList.toggle("on", x === c)); draw(c.dataset.f); });
  $(".chip").click();
}

/* 5. Langkah pemesanan dan syarat */
function renderOrder() {
  const s = $("#steps"); if (s) s.innerHTML = STEPS.map(([t, d], i) => `<li class="reveal"><b>${i + 1}</b><h3>${t}</h3><p>${d}</p></li>`).join("");
  const t = $("#terms"); if (t) t.innerHTML = TERMS.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("");
}

/* 6. Teks bergantian di hero */
function rotateText() {
  const el = $("#rot"); if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const w = ["green beans", "roasted beans", "ground coffee"]; let i = 0;
  setInterval(() => { i = (i + 1) % w.length; el.textContent = w[i]; }, 2200);
}

/* 7. Scroll reveal */
function observe() {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .15 });
  $$(".reveal:not(.in)").forEach(el => io.observe(el));
}

document.addEventListener("DOMContentLoaded", () => {
  renderLayout(); renderProducts(); renderOrder(); rotateText(); bindWA(); observe();
});

/* ===== Fitur halaman tambahan ===== */
const readTime = a => Math.max(1, Math.ceil((a.excerpt + " " + a.body).split(/\s+/).length / 200));

document.addEventListener("DOMContentLoaded", () => {
  /* 8. Detail produk (satu template, data dari data.js) */
  const box = $("#detail");
  if (box) {
    let id = box.dataset.id;
    if (!id.includes("-")) { const v = new URLSearchParams(location.search).get("v"); id = (["robusta","arabica","liberica"].includes(v) ? v : "robusta") + "-" + id; }
    const p = PRODUCTS.find(x => x.id === id);
    const h = $("h1"); if (h) h.textContent = p.name;
    document.title = p.name + " – Rahekspor Muria Raya";
    box.innerHTML = `<div class="slider mb" data-folder="products" data-name="${p.id}" data-n="3"></div>${tags(p)}<p class="sub">${p.desc}</p>
      <table class="tbl">${SPECS.map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`).join("")}</table>
      <div class="cta"><a class="btn primary" data-wa="Hello, I would like to request a sample of ${p.name}.">Request Sample</a><a class="btn ghost" data-wa="Hello, please send me the price for ${p.name}.">Request Price</a></div>
      <h3 class="mt">Related products</h3><div class="chips">${PRODUCTS.filter(x => x !== p).map(x => `<a class="chip" href="${x.url}">${x.name}</a>`).join("")}</div>`;
  }
  /* 9. Pencarian produk dan kalender panen */
  const ps = $("#psearch");
  if (ps) ps.oninput = () => $$("#product-grid .card").forEach(c => c.hidden = !c.textContent.toLowerCase().includes(ps.value.toLowerCase()));
  const h = $("#harvest");
  if (h) {
    const m = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    h.innerHTML = `<div class="cal">${Object.entries(HARVEST).map(([v, on]) => `<b>${v}</b>${m.map((x, i) => `<span class="${on.includes(i) ? "on" : ""}">${x}</span>`).join("")}`).join("")}</div>`;
  }
  /* 10. Services: layanan, alur ekspor, FAQ */
  const put = (id, arr, fn) => { const e = $(id); if (e) e.innerHTML = arr.map(fn).join(""); };
  put("#services", SERVICES, ([t, d], i) => `<div class="card reveal"><div class="thumb"><div class="ph"><span>Image space<small>assets/img/services/service-${i + 1}.jpg</small></span></div><img src="assets/img/services/service-${i + 1}.jpg" alt="${t}" loading="lazy" onerror="this.remove()"></div><h3>${t}</h3><p>${d}</p></div>`);
  put("#flow", FLOW, ([t, d], i) => `<li class="reveal"><b>${i + 1}</b><h3>${t}</h3><p>${d}</p></li>`);
  put("#faq", FAQ, ([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`);
  /* 11. Artikel: filter kategori, search, pagination */
  const list = $("#articles");
  if (list) {
    let cat = "All", q = "", page = 1; const per = 3;
    const draw = () => {
      const a = ARTICLES.filter(x => (cat === "All" || x.cat === cat) && (x.title + x.excerpt).toLowerCase().includes(q));
      const pages = Math.max(1, Math.ceil(a.length / per)); page = Math.min(page, pages);
      list.innerHTML = a.slice((page - 1) * per, page * per).map(x => `<article class="card"><div class="thumb"><div class="ph"><span>Image space<small>assets/img/articles/article-${x.id}.jpg</small></span></div><img src="assets/img/articles/article-${x.id}.jpg" alt="${x.title}" loading="lazy" onerror="this.remove()"></div><span class="tag">${x.cat}</span><h3>${x.title}</h3><p>${x.excerpt}</p><small>${readTime(x)} min read · Sample content</small><div class="row"><a class="btn ghost sm" href="article-detail.html?id=${x.id}">Read</a></div></article>`).join("") || "<p>No articles match your search. Try another keyword.</p>";
      $("#pager").innerHTML = Array.from({ length: pages }, (_, i) => `<button class="chip ${i + 1 === page ? "on" : ""}" data-p="${i + 1}">${i + 1}</button>`).join("");
      $$("#pager .chip").forEach(b => b.onclick = () => { page = +b.dataset.p; draw(); });
    };
    $("#acats").innerHTML = ["All", "News & Insights", "Buyer Guides"].map(c => `<button class="chip ${c === "All" ? "on" : ""}">${c}</button>`).join("");
    $$("#acats .chip").forEach(b => b.onclick = () => { cat = b.textContent; page = 1; $$("#acats .chip").forEach(x => x.classList.toggle("on", x === b)); draw(); });
    $("#asearch").oninput = e => { q = e.target.value.toLowerCase(); page = 1; draw(); };
    draw();
  }
  /* 12. Detail artikel + progress bar baca + share */
  const art = $("#article");
  if (art) {
    const a = ARTICLES.find(x => x.id == new URLSearchParams(location.search).get("id")) || ARTICLES[0];
    document.title = a.title + " – " + SITE.name; $("#atitle").textContent = a.title;
    art.innerHTML = `<div class="thumb cover"><div class="ph"><span>Image space<small>assets/img/articles/article-${a.id}.jpg</small></span></div><img src="assets/img/articles/article-${a.id}.jpg" alt="${a.title}" loading="lazy" onerror="this.remove()"></div><span class="tag">${a.cat}</span><p class="sub">${readTime(a)} min read · Sample content – replace with a real article</p><p>${a.excerpt}</p><p>${a.body}</p><button class="btn ghost sm mt" id="share">Share</button>`;
    $("#share").onclick = () => navigator.share ? navigator.share({ title: a.title, url: location.href }) : navigator.clipboard.writeText(location.href).then(() => $("#share").textContent = "Link copied");
    addEventListener("scroll", () => $("#progress").style.width = (scrollY / Math.max(1, document.body.scrollHeight - innerHeight) * 100) + "%", { passive: true });
  }
  /* 13. Form quote -> WhatsApp (validasi real-time lewat CSS :invalid) */
  const f = $("#quote");
  if (f) f.onsubmit = e => {
    e.preventDefault(); if (!f.checkValidity()) return f.reportValidity();
    const d = Object.fromEntries(new FormData(f));
    open(waLink("New enquiry\n" + Object.entries(d).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join("\n")), "_blank");
  };
  /* 14. Kalkulator FOB/CIF (harga diisi sendiri oleh pengguna) */
  const c = $("#calc");
  if (c) {
    const run = () => {
      const v = n => +c.elements[n].value || 0;
      const usd = v("qty") * v("price") + (c.elements.inc.value === "CIF" ? v("freight") + v("ins") : 0);
      $("#total").textContent = `Estimate: USD ${usd.toLocaleString()}`;
    };
    c.oninput = run; run();
  }
  initSliders(); bindWA(); observe();
});

/* 15. Slider gambar: placeholder bergerak, bisa digeser, autoplay.
   Nama file gambar: assets/img/<data-folder>/<data-name>-1.jpg, -2.jpg, -3.jpg ... */
function initSliders() {
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  $$(".slider").forEach(s => {
    const n = +s.dataset.n || 3, bg = s.classList.contains("bg");
    const slides = Array.from({ length: n }, (_, i) => {
      const src = `assets/img/${s.dataset.folder}/${s.dataset.name}-${i + 1}.jpg`;
      return `<div class="slide"><div class="ph"><span>Image space ${i + 1}<small>${src}</small></span></div><img src="${src}" alt="${SITE.name} photo ${i + 1}" loading="lazy" onerror="this.remove()"></div>`;
    }).join("");
    s.innerHTML = `<div class="track" ${bg ? 'aria-hidden="true"' : ""}>${slides}</div>` + (bg ? "" : `<div class="dots">${Array.from({ length: n }, (_, i) => `<button aria-label="Image ${i + 1}"></button>`).join("")}</div>`);
    const t = $(".track", s), dots = $$(".dots button", s); let i = 0, hold = false;
    const show = k => { i = (k + n) % n; t.scrollTo({ left: i * t.clientWidth, behavior: "smooth" }); };
    t.addEventListener("scroll", () => { i = Math.round(t.scrollLeft / t.clientWidth); dots.forEach((d, j) => d.classList.toggle("on", j === i)); }, { passive: true });
    dots.forEach((d, j) => d.onclick = () => show(j));
    ["pointerenter", "touchstart"].forEach(e => s.addEventListener(e, () => hold = true, { passive: true }));
    ["pointerleave", "touchend"].forEach(e => s.addEventListener(e, () => hold = false, { passive: true }));
    if (!calm) setInterval(() => { if (!hold) show(i + 1); }, bg ? 5000 : 4000);
    if (dots[0]) dots[0].classList.add("on");
  });
}

// Favicon
document.head.insertAdjacentHTML('beforeend','<link rel="icon" type="image/png" href="assets/img/logo/favicon.png">');
