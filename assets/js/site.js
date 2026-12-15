/* Interactions du blog d'Arol Djoutsop (sans dépendance) */
(function () {
  "use strict";
  var EMAIL = "aroldjoutsop19@gmail.com";
  var root = document.querySelector(".ad-root");
  if (!root) return;
  root.classList.add("ad-js");
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
  var lockCount = 0;
  function lock(on) { lockCount = Math.max(0, lockCount + (on ? 1 : -1)); document.documentElement.style.overflow = lockCount > 0 ? "hidden" : ""; }
  function scrollToEl(el) { if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); }

  /* En-tête : pilule, puis barre fixe au défilement */
  var header = $("[data-header]");
  var toTop = $("[data-to-top]");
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
  }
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

  /* Grilles d'articles : mosaïque et pagination indépendante par bloc */
  function masonry(grid) {
    if (!grid || !grid.classList.contains("is-masonry")) return;
    var cs = getComputedStyle(grid);
    var row = parseFloat(cs.gridAutoRows) || 4;
    var gap = parseFloat(cs.columnGap) || 28;
    var one = cs.gridTemplateColumns.split(" ").length < 2;
    $$(".ad-card", grid).forEach(function (c) {
      if (c.hidden) return;
      c.style.gridRowEnd = "";
      if (one) return;
      var h = c.getBoundingClientRect().height;
      c.style.gridRowEnd = "span " + Math.ceil((h + gap) / row);
    });
    grid.classList.toggle("is-laid", !one);
  }
  var blocks = $$("[data-paged]").map(function (box) {
    var grid = $("[data-articles]", box), pager = $("[data-pager]", box);
    var st = { box: box, grid: grid, pager: pager, cards: grid ? $$(".ad-card", grid) : [], pages: +box.getAttribute("data-pages") || 1, page: 1 };
    st.render = function () {
      st.cards.forEach(function (c) { c.hidden = +c.getAttribute("data-page") !== st.page; if (!c.hidden) c.classList.add("is-in"); });
      if (pager) {
        pager.classList.toggle("is-single", st.pages < 2);
        $("[data-page-label]", pager).textContent = "Page " + st.page + " sur " + st.pages;
        $("[data-prev]", pager).disabled = st.page === 1;
        $("[data-next]", pager).disabled = st.page === st.pages;
      }
      masonry(grid);
    };
    function go(d) { var n = st.page + d; if (n < 1 || n > st.pages) return; st.page = n; st.render(); scrollToEl(box.closest("section") || box); }
    if (pager) {
      $("[data-prev]", pager).addEventListener("click", function () { go(-1); });
      $("[data-next]", pager).addEventListener("click", function () { go(1); });
    }
    $$("img", grid || box).forEach(function (im) { if (!im.complete) im.addEventListener("load", function () { masonry(grid); }); });
    st.render();
    return st;
  });
  var relay;
  function relayout() { clearTimeout(relay); relay = setTimeout(function () { blocks.forEach(function (b) { masonry(b.grid); }); }, 80); }
  window.addEventListener("resize", relayout);
  window.addEventListener("load", relayout);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(relayout);

  function openAcc(id) { var d = document.getElementById(id); if (d && d.tagName === "DETAILS") { d.open = true; return d; } return null; }
  // Traite un #ancre de la page courante. Renvoie true si géré.
  function handleHash(hash, smooth) {
    if (!hash) return false;
    var acc = openAcc(hash);
    if (acc) { if (smooth) scrollToEl(acc); else acc.scrollIntoView(); return true; }
    return false;
  }

  // Liens vers une ancre de la page courante (ex. index.html#mobile depuis l'accueil)
  function samePage(a) {
    try {
      var u = new URL(a.href, location.href);
      if (u.origin !== location.origin || !u.hash) return false;
      var dir = function (p) { return p.replace(/[^\/]*$/, ""); };
      var file = function (p) { return p.replace(/^.*\//, ""); };
      if (dir(u.pathname) !== dir(location.pathname)) return false;
      var f1 = file(u.pathname), f2 = file(location.pathname);
      return f1 === f2 || ((f1 === "" || f1 === "index.html") && (f2 === "" || f2 === "index.html"));
    } catch (e) { return false; }
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a || a.target === "_blank" || e.metaKey || e.ctrlKey || e.shiftKey) return;
    if (!samePage(a)) return;
    var hash = decodeURIComponent(new URL(a.href, location.href).hash.slice(1));
    drawerOpen(false);
    if (handleHash(hash, true)) {
      e.preventDefault();
      if (history.replaceState) history.replaceState(null, "", "#" + hash);
    }
  });
  window.addEventListener("hashchange", function () { handleHash(decodeURIComponent(location.hash.slice(1)), true); });
  if (location.hash) {
    var h0 = decodeURIComponent(location.hash.slice(1));
    window.addEventListener("load", function () { setTimeout(function () { handleHash(h0, false); }, 30); });
    handleHash(h0, false);
  }

  /* Inscription par e-mail (ouvre la messagerie) */
  var sub = $("[data-subscribe]");
  if (sub) sub.addEventListener("submit", function (e) {
    e.preventDefault();
    var mail = sub.email.value.trim();
    var body = "Bonjour Arol,\n\nJe souhaite recevoir vos nouveaux articles par e-mail.\n\nMon adresse : " + mail + "\n";
    $("[data-subscribe-note]").hidden = false;
    window.location.href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent("Inscription au blog") + "&body=" + encodeURIComponent(body);
  });

  /* Commentaires : mise en forme et envoi par e-mail */
  var cform = $("[data-comment-form]");
  if (cform) {
    var ta = cform.message;
    $$("[data-wrap],[data-prefix]", cform).forEach(function (b) {
      b.addEventListener("click", function () {
        var a = ta.selectionStart, z = ta.selectionEnd, v = ta.value, sel = v.slice(a, z);
        var w = b.getAttribute("data-wrap"), pre = b.getAttribute("data-prefix"), out;
        out = w ? w + (sel || "texte") + w : pre + (sel || "");
        ta.value = v.slice(0, a) + out + v.slice(z); ta.focus();
        ta.selectionStart = a + (w ? w.length : out.length); ta.selectionEnd = a + out.length - (w ? w.length : 0);
      });
    });
    cform.addEventListener("submit", function (e) {
      e.preventDefault();
      var titre = (($(".ad-post h1") || {}).textContent || document.title).trim();
      var body = "Article : " + titre + "\n" + location.href.split("#")[0] + "\n\nNom : " + cform.nom.value.trim() + "\nE-mail : " + cform.email.value.trim() + (cform.site.value.trim() ? "\nSite web : " + cform.site.value.trim() : "") + "\n\n" + ta.value.trim() + "\n";
      window.location.href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent("Commentaire : " + titre) + "&body=" + encodeURIComponent(body);
    });
  }

  /* Partage d'un article */
  var shareBox = $("[data-share-box]");
  if (shareBox) {
    var url = location.href.split("#")[0];
    var title = (($(".ad-post h1") || $("main h1") || {}).textContent || document.title).trim();
    var u = encodeURIComponent(url), t = encodeURIComponent(title);
    var links = {
      facebook: "https://www.facebook.com/sharer/sharer.php?u=" + u,
      x: "https://twitter.com/intent/tweet?url=" + u + "&text=" + t,
      linkedin: "https://www.linkedin.com/sharing/share-offsite/?url=" + u,
      whatsapp: "https://wa.me/?text=" + encodeURIComponent(title + " " + url),
    };
    $$("[data-share]", shareBox).forEach(function (a) { a.href = links[a.getAttribute("data-share")]; });
    var field = $("[data-copy-url]", shareBox), label = $("[data-copy-label]", shareBox);
    field.value = url;
    $("[data-copy-btn]", shareBox).addEventListener("click", function () {
      function done() { label.textContent = "Lien copié"; setTimeout(function () { label.textContent = "Copier le lien"; }, 2200); }
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(done, function () { field.select(); document.execCommand("copy"); done(); });
      else { field.select(); document.execCommand("copy"); done(); }
    });
  }

  /* Formulaire de contact (ouvre WhatsApp avec le message) */
  var cform = $("[data-contact-form]");
  if (cform) cform.addEventListener("submit", function (e) {
    e.preventDefault();
    var wa = cform.getAttribute("data-wa");
    var txt = "Bonjour Arol, je m'appelle " + cform.prenom.value.trim() + " (" + cform.email.value.trim() + ").\n\n" + cform.message.value.trim();
    var note = $("[data-contact-note]"); if (note) note.hidden = false;
    window.open(wa + "?text=" + encodeURIComponent(txt), "_blank", "noopener");
  });

  /* Recherche */
  var box = $("[data-search-box]");
  var input = $("[data-search-input]");
  var results = $("[data-search-results]");
  var items = $$("[data-search-index] li").map(function (li) {
    var a = $("a", li);
    return { text: li.getAttribute("data-search").toLowerCase(), title: a.textContent, href: a.href, color: li.getAttribute("data-color"), label: li.getAttribute("data-label") };
  });
  function norm(s) { return s.normalize ? s.normalize("NFD").replace(/[̀-ͯ]/g, "") : s; }
  function search() {
    var q = norm(input.value.trim().toLowerCase());
    results.innerHTML = "";
    if (!q) return;
    var words = q.split(/\s+/);
    var found = items.filter(function (it) { var t = norm(it.text); return words.every(function (w) { return t.indexOf(w) !== -1; }); });
    if (!found.length) { var li = document.createElement("li"); li.className = "ad-search-empty"; li.textContent = "Aucun article pour « " + input.value.trim() + " »."; results.appendChild(li); return; }
    found.forEach(function (it) {
      var li = document.createElement("li"), a = document.createElement("a"), dot = document.createElement("span"), t = document.createElement("span"), k = document.createElement("small");
      a.href = it.href; a.className = "ad-search-hit";
      dot.className = "ad-dot"; dot.style.background = it.color; t.textContent = it.title; k.textContent = it.label;
      a.appendChild(dot); a.appendChild(t); a.appendChild(k);
      li.appendChild(a); results.appendChild(li);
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
    if (e.key === "Escape") { searchOpen(false); drawerOpen(false); }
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
