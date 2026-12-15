/* Interactions du site d'Arol Djoutsop (sans dépendance) */
(function () {
  "use strict";
  var EMAIL = "aroldjoutsop19@gmail.com";
  var root = document.querySelector(".ad-root");
  if (!root) return;
  root.classList.add("ad-js");
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
  var lockCount = 0;
  function lock(on) { lockCount += on ? 1 : -1; document.documentElement.style.overflow = lockCount > 0 ? "hidden" : ""; }

  /* En-tête : pilule, puis barre fixe au défilement */
  var header = $("[data-header]");
  var spacer = document.createElement("div");
  spacer.className = "ad-header-spacer";
  header.parentNode.insertBefore(spacer, header.nextSibling);
  var threshold = 0;
  function measure() { if (!header.classList.contains("is-fixed")) threshold = header.offsetTop + header.offsetHeight + 40; }
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    var fixed = header.classList.contains("is-fixed");
    if (y > threshold && !fixed) {
      spacer.style.height = header.offsetHeight + "px"; spacer.style.display = "block";
      header.classList.add("is-fixed");
    } else if (y <= threshold - 40 && fixed) {
      header.classList.remove("is-fixed"); spacer.style.display = "none";
    }
    toTop.classList.toggle("is-visible", y > 600);
    // lien actif
    var current = "";
    $$("main section[id]").forEach(function (s) { if (s.getBoundingClientRect().top < 140) current = s.id; });
    $$(".ad-nav a").forEach(function (a) { a.classList.toggle("is-active", a.getAttribute("href") === "#" + current); });
  }
  var toTop = $("[data-to-top]");
  toTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
  measure();
  window.addEventListener("resize", measure);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Menu mobile */
  var drawer = $("[data-drawer]");
  function drawerOpen(on) {
    if (drawer.classList.contains("is-open") === on) return;
    drawer.classList.toggle("is-open", on); drawer.setAttribute("aria-hidden", on ? "false" : "true"); lock(on);
  }
  $$("[data-open-drawer]").forEach(function (b) { b.addEventListener("click", function () { drawerOpen(true); }); });
  $$("[data-close-drawer]").forEach(function (b) { b.addEventListener("click", function () { drawerOpen(false); }); });
  drawer.addEventListener("click", function (e) { if (e.target === drawer) drawerOpen(false); });

  /* Liens vers Contact et À propos : ouvrir l'accordéon */
  function openAcc(id) { var d = document.getElementById(id); if (d && d.tagName === "DETAILS") d.open = true; }
  $$('a[href="#contact"], a[href="#a-propos"], a[href="#offres"]').forEach(function (a) {
    a.addEventListener("click", function () { openAcc(a.getAttribute("href").slice(1)); });
  });
  if (location.hash) openAcc(location.hash.slice(1));

  /* Devis par e-mail */
  var quote = $("[data-quote]");
  quote.addEventListener("submit", function (e) {
    e.preventDefault();
    var mail = quote.email.value.trim();
    var body = "Bonjour Arol,\n\nJ'aimerais recevoir un devis pour mon projet.\n\nMon projet en quelques mots :\n\n\nMon adresse e-mail : " + mail + "\n";
    $("[data-quote-note]").hidden = false;
    window.location.href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent("Demande de devis") + "&body=" + encodeURIComponent(body);
  });

  /* Projets : filtre par domaine et pagination */
  var grid = $("[data-projects]");
  var cards = $$(".ad-card", grid);
  var pager = $("[data-pager]");
  var pages = +pager.getAttribute("data-pages");
  var page = 1, filter = "all";
  var labels = {};
  $$(".ad-topic").forEach(function (t) { labels[t.getAttribute("data-filter")] = $(".ad-topic-label", t).textContent; });
  function render() {
    var list = cards.filter(function (c) { return filter === "all" || c.getAttribute("data-cat") === filter; });
    cards.forEach(function (c) { c.hidden = true; });
    if (filter === "all") {
      list.forEach(function (c) { c.hidden = +c.getAttribute("data-page") !== page; });
      pager.hidden = false;
      $("[data-page-label]").textContent = "Page " + page + " sur " + pages;
      $("[data-prev]").disabled = page === 1;
      $("[data-next]").disabled = page === pages;
    } else {
      list.forEach(function (c) { c.hidden = false; });
      pager.hidden = true;
    }
    list.forEach(function (c) { if (!c.hidden) c.classList.add("is-in"); });
    var state = $("[data-filter-state]");
    state.hidden = filter === "all";
    if (filter !== "all") $("[data-filter-label]").textContent = list.length + " projet" + (list.length > 1 ? "s" : "") + " · " + (labels[filter] || "");
    $$(".ad-topic").forEach(function (t) { t.classList.toggle("is-active", t.getAttribute("data-filter") === filter); });
  }
  function goProjects() { document.getElementById("projets").scrollIntoView({ behavior: "smooth" }); }
  $$("[data-filter]").forEach(function (b) {
    b.addEventListener("click", function (e) {
      e.preventDefault();
      var f = b.getAttribute("data-filter");
      if (f === "seo") { document.getElementById("services").scrollIntoView({ behavior: "smooth" }); return; }
      filter = f; page = 1; render(); goProjects();
    });
  });
  $("[data-prev]").addEventListener("click", function () { if (page > 1) { page--; render(); goProjects(); } });
  $("[data-next]").addEventListener("click", function () { if (page < pages) { page++; render(); goProjects(); } });
  render();

  /* Fenêtre de détail */
  var modal = $("[data-modal]");
  var modalBody = $("[data-modal-body]");
  var lastFocus = null;
  function openProject(slug) {
    var src = document.getElementById("detail-" + slug);
    if (!src) return;
    lastFocus = document.activeElement;
    modalBody.innerHTML = src.innerHTML;
    var h = $(".ad-modal-h", modalBody); if (h) h.id = "ad-modal-title";
    if (!modal.classList.contains("is-open")) lock(true);
    modal.classList.add("is-open"); modal.setAttribute("aria-hidden", "false");
    $("[data-close-modal]").focus();
  }
  function closeModal() {
    if (!modal.classList.contains("is-open")) return;
    modal.classList.remove("is-open"); modal.setAttribute("aria-hidden", "true"); lock(false);
    if (lastFocus) lastFocus.focus();
  }
  $$("[data-open-project]").forEach(function (b) { b.addEventListener("click", function () { openProject(b.getAttribute("data-open-project")); }); });
  $("[data-close-modal]").addEventListener("click", closeModal);
  modal.addEventListener("click", function (e) { if (e.target === modal) closeModal(); });

  /* Recherche */
  var box = $("[data-search-box]");
  var input = $("[data-search-input]");
  var results = $("[data-search-results]");
  var items = $$("[data-search]").map(function (el) {
    var isProject = el.hasAttribute("data-cat");
    var pill = $(".ad-pill", el);
    return {
      el: el, text: el.getAttribute("data-search").toLowerCase(), title: $("h4", el).textContent,
      color: pill ? pill.style.background : "#206a35", kind: isProject ? "Projet" : "Service",
      slug: isProject ? $("[data-open-project]", el).getAttribute("data-open-project") : null,
    };
  });
  function norm(s) { return s.normalize ? s.normalize("NFD").replace(/[̀-ͯ]/g, "") : s; }
  function search() {
    var q = norm(input.value.trim().toLowerCase());
    results.innerHTML = "";
    if (!q) return;
    var found = items.filter(function (it) { return norm(it.text).indexOf(q) !== -1; });
    if (!found.length) { var li = document.createElement("li"); li.className = "ad-search-empty"; li.textContent = "Aucun résultat pour « " + input.value.trim() + " »."; results.appendChild(li); return; }
    found.forEach(function (it) {
      var li = document.createElement("li"), b = document.createElement("button"), dot = document.createElement("span"), t = document.createElement("span"), k = document.createElement("small");
      dot.className = "ad-dot"; dot.style.background = it.color; t.textContent = it.title; k.textContent = it.kind;
      b.appendChild(dot); b.appendChild(t); b.appendChild(k);
      b.addEventListener("click", function () {
        searchOpen(false);
        if (it.slug) { openProject(it.slug); }
        else { it.el.scrollIntoView({ behavior: "smooth", block: "center" }); }
      });
      li.appendChild(b); results.appendChild(li);
    });
  }
  function searchOpen(on) {
    if (box.classList.contains("is-open") === on) return;
    box.classList.toggle("is-open", on); box.setAttribute("aria-hidden", on ? "false" : "true"); lock(on);
    if (on) { drawerOpen(false); setTimeout(function () { input.focus(); }, 60); }
  }
  input.addEventListener("input", search);
  $$("[data-open-search]").forEach(function (b) { b.addEventListener("click", function () { searchOpen(true); }); });
  $("[data-close-search]").addEventListener("click", function () { searchOpen(false); });
  box.addEventListener("click", function (e) { if (e.target === box) searchOpen(false); });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { searchOpen(false); closeModal(); drawerOpen(false); }
  });

  /* Apparition au défilement */
  var reveal = $$("[data-reveal]");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    reveal.forEach(function (el) { io.observe(el); });
  } else {
    reveal.forEach(function (el) { el.classList.add("is-in"); });
  }
})();
