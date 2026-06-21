/* QM2 docs — shared behaviour: theme toggle, mobile nav, active nav,
   right-hand "On this page" TOC builder + scroll-spy, and client search. */
(function () {
  "use strict";

  /* ---- theme ---- */
  var root = document.documentElement;
  function setTheme(t) {
    root.setAttribute("data-theme", t);
    try { window.localStorage.setItem("qm2docs-theme", t); } catch (e) {}
    var btn = document.getElementById("themeToggle");
    if (btn) btn.textContent = t === "dark" ? "☀" : "🌙";
  }
  (function initTheme() {
    var saved = null;
    try { saved = window.localStorage.getItem("qm2docs-theme"); } catch (e) {}
    if (!saved) saved = (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) ? "dark" : "light";
    setTheme(saved);
  })();

  document.addEventListener("click", function (e) {
    var t = e.target.closest && e.target.closest("#themeToggle");
    if (t) { setTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark"); }
  });

  /* ---- mobile sidebar ---- */
  function toggleSidebar(force) {
    var sb = document.querySelector(".sidebar");
    var sc = document.querySelector(".scrim");
    if (!sb) return;
    var open = force != null ? force : !sb.classList.contains("open");
    sb.classList.toggle("open", open);
    if (sc) sc.classList.toggle("show", open);
  }
  document.addEventListener("click", function (e) {
    if (e.target.closest && e.target.closest("#menuToggle")) { toggleSidebar(); }
    else if (e.target.classList && e.target.classList.contains("scrim")) { toggleSidebar(false); }
  });

  /* ---- mark active nav link ---- */
  (function activeNav() {
    var here = location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".sidebar a").forEach(function (a) {
      var href = (a.getAttribute("href") || "").split("#")[0];
      if (href === here) a.classList.add("active");
    });
  })();

  /* ---- build right-hand TOC from h2/h3 + scroll-spy ---- */
  var headings = [];
  (function buildToc() {
    var toc = document.getElementById("toc");
    var content = document.querySelector(".content");
    if (!toc || !content) return;
    var hs = content.querySelectorAll("h2, h3");
    if (!hs.length) { toc.style.display = "none"; return; }
    var ul = document.createElement("ul");
    hs.forEach(function (h) {
      if (!h.id) {
        h.id = h.textContent.trim().toLowerCase()
          .replace(/[^\w\s-]/g, "").replace(/\s+/g, "-");
      }
      // anchor link inside heading
      var hl = document.createElement("a");
      hl.className = "headerlink"; hl.href = "#" + h.id; hl.textContent = "¶";
      h.appendChild(hl);

      var li = document.createElement("li");
      if (h.tagName === "H3") li.className = "sub";
      var a = document.createElement("a");
      a.href = "#" + h.id; a.textContent = h.textContent.replace("¶", "");
      li.appendChild(a); ul.appendChild(li);
      headings.push({ id: h.id, link: a, el: h });
    });
    toc.appendChild(ul);
  })();

  function onScroll() {
    if (!headings.length) return;
    var pos = window.scrollY + 90;
    var current = headings[0];
    for (var i = 0; i < headings.length; i++) {
      if (headings[i].el.offsetTop <= pos) current = headings[i];
    }
    headings.forEach(function (h) { h.link.classList.toggle("active", h === current); });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---- lightweight client-side search over a static index ---- */
  var SEARCH_INDEX = window.QM2_SEARCH_INDEX || [];
  var input = document.getElementById("searchInput");
  var results = document.getElementById("searchResults");
  function runSearch() {
    if (!input || !results) return;
    var q = input.value.trim().toLowerCase();
    if (q.length < 2) { results.classList.remove("show"); results.innerHTML = ""; return; }
    var terms = q.split(/\s+/);
    var hits = SEARCH_INDEX.map(function (item) {
      var hay = (item.title + " " + item.text).toLowerCase();
      var score = 0;
      terms.forEach(function (t) { if (hay.indexOf(t) !== -1) score += (item.title.toLowerCase().indexOf(t) !== -1 ? 3 : 1); });
      return { item: item, score: score };
    }).filter(function (h) { return h.score > 0; })
      .sort(function (a, b) { return b.score - a.score; })
      .slice(0, 12);
    if (!hits.length) { results.innerHTML = '<a style="cursor:default;color:var(--muted)">No matches</a>'; results.classList.add("show"); return; }
    results.innerHTML = hits.map(function (h) {
      return '<a href="' + h.item.url + '">' + h.item.title + '<small>' + h.item.section + '</small></a>';
    }).join("");
    results.classList.add("show");
  }
  if (input) {
    input.addEventListener("input", runSearch);
    input.addEventListener("focus", runSearch);
    document.addEventListener("click", function (e) {
      if (!e.target.closest || !e.target.closest(".doc-search")) {
        if (results) results.classList.remove("show");
      }
    });
  }
})();
