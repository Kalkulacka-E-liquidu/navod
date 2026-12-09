/* Návod ke Kalkulačce E-liquidů – společný vykreslovač (čisté HTML/CSS/JS, bez sestavování). */
(function () {
  "use strict";
  var DOC = document.documentElement, ROOT = DOC.getAttribute("data-root") || "./", CH = DOC.getAttribute("data-chapter") || "hub", PRINT = DOC.hasAttribute("data-print");
  var APP_URL = "https://kalkulacka-e-liquidu-web.onrender.com/";
  var LANGS = [{ code: "cs", name: "Čeština" }, { code: "en", name: "English" }, { code: "de", name: "Deutsch" }, { code: "fr", name: "Français" }, { code: "pl", name: "Polski" }, { code: "es", name: "Español" }];
  var FLAGS = {
    cs: '<rect width="30" height="20" fill="#fff"/><path d="M0 10H30V20H0Z" fill="#d7141a"/><path d="M0 0L15 10L0 20Z" fill="#11457e"/>',
    en: '<rect width="30" height="20" fill="#fff"/><path d="M0 0H30V1.55H0ZM0 3.1H30V4.65H0ZM0 6.2H30V7.75H0ZM0 9.3H30V10.85H0ZM0 12.4H30V13.95H0ZM0 15.5H30V17.05H0ZM0 18.6H30V20H0Z" fill="#b22234"/><rect width="13" height="10.8" fill="#3c3b6e"/>',
    de: '<rect width="30" height="6.67" fill="#111"/><rect y="6.67" width="30" height="6.66" fill="#d00"/><rect y="13.33" width="30" height="6.67" fill="#ffce00"/>',
    fr: '<rect width="10" height="20" fill="#0055a4"/><rect x="10" width="10" height="20" fill="#fff"/><rect x="20" width="10" height="20" fill="#ef4135"/>',
    pl: '<rect width="30" height="10" fill="#fff"/><rect y="10" width="30" height="10" fill="#dc143c"/>',
    es: '<rect width="30" height="5" fill="#aa151b"/><rect y="5" width="30" height="10" fill="#f1bf00"/><rect y="15" width="30" height="5" fill="#aa151b"/>'
  };
  var S = {
    cs: { menu: "Menu", contents: "Obsah kapitoly", chapters: "Kapitoly", next: "Další kapitola", prev: "Předchozí kapitola", home: "Návod", open: "Otevřít aplikaci", pdf: "Stáhnout návod (PDF)", all: "Celý návod na jedné stránce", disc: "Právní upozornění", discT: "Kalkulačka slouží jako pomůcka. Autor nenese odpovědnost za způsob míchání, za škody ani za chybné výpočty – podrobně v kapitole Právní upozornění.", age: "Pouze pro osoby starší 18 let.", contact: "Kontakt", top: "Nahoru", doc: "Kalkulačka E-liquidů 2.6 – návod", cover: "Uživatelský návod", ver: "Verze 2.6", tap: "Kliknutím obrázek zvětšíte" },
    en: { menu: "Menu", contents: "On this page", chapters: "Chapters", next: "Next chapter", prev: "Previous chapter", home: "Manual", open: "Open the app", pdf: "Download manual (PDF)", all: "Whole manual on one page", disc: "Legal notice", discT: "The calculator is an aid only. The author accepts no responsibility for how you mix, for any harm or for incorrect calculations – see the Legal notice chapter.", age: "For persons aged 18 and over only.", contact: "Contact", top: "Back to top", doc: "E-liquid Calculator 2.6 – manual", cover: "User manual", ver: "Version 2.6", tap: "Click an image to enlarge it" },
    de: { menu: "Menü", contents: "Auf dieser Seite", chapters: "Kapitel", next: "Nächstes Kapitel", prev: "Vorheriges Kapitel", home: "Anleitung", open: "App öffnen", pdf: "Anleitung herunterladen (PDF)", all: "Gesamte Anleitung auf einer Seite", disc: "Rechtliche Hinweise", discT: "Der Rechner ist nur ein Hilfsmittel. Der Autor übernimmt keine Verantwortung für die Art des Mischens, für Schäden oder fehlerhafte Berechnungen – Details im Kapitel Rechtliche Hinweise.", age: "Nur für Personen ab 18 Jahren.", contact: "Kontakt", top: "Nach oben", doc: "E-Liquid-Rechner 2.6 – Anleitung", cover: "Benutzerhandbuch", ver: "Version 2.6", tap: "Zum Vergrößern auf ein Bild klicken" },
    fr: { menu: "Menu", contents: "Dans cette page", chapters: "Chapitres", next: "Chapitre suivant", prev: "Chapitre précédent", home: "Guide", open: "Ouvrir l’application", pdf: "Télécharger le guide (PDF)", all: "Tout le guide sur une page", disc: "Mentions légales", discT: "Le calculateur n’est qu’une aide. L’auteur n’assume aucune responsabilité quant à la façon de mélanger, aux dommages ou aux erreurs de calcul – voir le chapitre Mentions légales.", age: "Réservé aux personnes de 18 ans et plus.", contact: "Contact", top: "Haut de page", doc: "Calculateur d’e-liquides 2.6 – guide", cover: "Guide d’utilisation", ver: "Version 2.6", tap: "Cliquez sur une image pour l’agrandir" },
    pl: { menu: "Menu", contents: "Na tej stronie", chapters: "Rozdziały", next: "Następny rozdział", prev: "Poprzedni rozdział", home: "Poradnik", open: "Otwórz aplikację", pdf: "Pobierz poradnik (PDF)", all: "Cały poradnik na jednej stronie", disc: "Informacje prawne", discT: "Kalkulator jest tylko pomocą. Autor nie ponosi odpowiedzialności za sposób mieszania, za szkody ani za błędne obliczenia – szczegóły w rozdziale Informacje prawne.", age: "Wyłącznie dla osób od 18 roku życia.", contact: "Kontakt", top: "Do góry", doc: "Kalkulator e-liquidów 2.6 – poradnik", cover: "Instrukcja użytkownika", ver: "Wersja 2.6", tap: "Kliknij obraz, aby go powiększyć" },
    es: { menu: "Menú", contents: "En esta página", chapters: "Capítulos", next: "Capítulo siguiente", prev: "Capítulo anterior", home: "Manual", open: "Abrir la aplicación", pdf: "Descargar el manual (PDF)", all: "Todo el manual en una página", disc: "Aviso legal", discT: "La calculadora es solo una ayuda. El autor no asume responsabilidad por la forma de mezclar, por daños ni por cálculos erróneos; detalles en el capítulo Aviso legal.", age: "Solo para mayores de 18 años.", contact: "Contacto", top: "Subir", doc: "Calculadora de e-liquids 2.6 – manual", cover: "Manual de usuario", ver: "Versión 2.6", tap: "Haz clic en una imagen para ampliarla" }
  };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var state = { lang: "cs" };
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function term(k) {
    var t = (window.TERMS && window.TERMS[state.lang] && window.TERMS[state.lang][k]);
    if (t === undefined) { if (window.console) console.warn("Chybí termín:", k); t = k; }
    return t;
  }
  function inline(s) {   // [[UI termín]], **tučně**, `kód`, [text](url), {mail}
    return esc(s)
      .replace(/\[\[(.+?)\]\]/g, function (m, k) { return '<b class="ui">' + esc(term(k.replace(/&amp;/g, "&").replace(/&#39;/g, "'").replace(/&quot;/g, '"'))) + "</b>"; })
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/`(.+?)`/g, "<code>$1</code>")
      .replace(/\[([^\]]+)\]\((.+?)\)/g, function (m, t, u) { return '<a href="' + u.replace(/%ROOT%/g, ROOT).replace(/%LANG%/g, state.lang) + '">' + t + "</a>"; })
      .replace(/\{mail\}/g, '<a class="mailto" data-m="1"></a>');
  }
  function flag(c) { return '<svg class="flag" viewBox="0 0 30 20" aria-hidden="true">' + FLAGS[c] + "</svg>"; }
  var ICONS = {
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    tip: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.7.6 1 1.2 1 2.1h5c0-.9.3-1.5 1-2.1A6 6 0 0 0 12 3z"/>',
    warn: '<path d="M12 3 2 20h20L12 3z"/><path d="M12 10v5M12 18h.01"/>',
    danger: '<circle cx="12" cy="12" r="9"/><path d="M8 8l8 8M16 8l-8 8"/>'
  };
  function svg(n) { return '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">' + ICONS[n] + "</svg>"; }
  function img(name) { return ROOT + "assets/man/" + state.lang + "/" + name + ".webp"; }
  function slug(t) { return t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }

  function blocks(list, idp) {
    var out = [];
    list.forEach(function (b) {
      var t = b[0];
      if (t === "h2") out.push('<h2 id="' + (idp || "") + b[1] + '">' + inline(b[2]) + "</h2>");
      else if (t === "h3") out.push("<h3>" + inline(b[1]) + "</h3>");
      else if (t === "p") out.push("<p>" + inline(b[1]) + "</p>");
      else if (t === "ul" || t === "ol") out.push("<" + t + ">" + b[1].map(function (x) { return "<li>" + inline(x) + "</li>"; }).join("") + "</" + t + ">");
      else if (t === "legend") out.push('<ol class="legend">' + b[1].map(function (x) { return "<li><span>" + inline(x) + "</span></li>"; }).join("") + "</ol>");
      else if (t === "note") out.push('<div class="note ' + b[1] + '">' + svg(b[1]) + "<div><strong class=\"nt\">" + inline(b[2]) + "</strong><p>" + inline(b[3]) + "</p></div></div>");
      else if (t === "table") out.push('<div class="tw"><table><thead><tr>' + b[1].map(function (h) { return "<th>" + inline(h) + "</th>"; }).join("") + "</tr></thead><tbody>" + b[2].map(function (r) { return "<tr>" + r.map(function (c) { return "<td>" + inline(c) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>");
      else if (t === "img") out.push('<figure><a href="' + img(b[1]) + '" target="_blank" rel="noopener"><img src="' + img(b[1]) + '" alt="' + esc(b[2]) + '" loading="lazy"></a><figcaption>' + inline(b[3] || b[2]) + "</figcaption></figure>");
      else if (t === "html") out.push(b[1]);
    });
    return out.join("\n");
  }
  function hub() { return window.MAN.hub[state.lang]; }
  function chapters() { return hub().chapters; }         // [[slug, title, desc], ...]
  function chapUrl(slugv) { return ROOT + slugv + "/?lang=" + state.lang; }
  function content(c) { var m = window.MAN[c]; return m && m[state.lang]; }

  function header() {
    var L = S[state.lang];
    var cur = LANGS.filter(function (l) { return l.code === state.lang; })[0];
    return '<div class="bg" aria-hidden="true"></div><header class="top"><div class="wrap top-in">' +
      '<a class="brand" href="' + ROOT + '?lang=' + state.lang + '"><img src="' + ROOT + 'assets/img/logo-drop.webp" alt="" width="40" height="48"><span class="brand-t">Kalkulačka <em>E-liquidů</em></span><span class="ver">2.6</span></a>' +
      '<nav class="top-nav"><a href="' + ROOT + '?lang=' + state.lang + '">' + esc(L.home) + '</a><a href="' + APP_URL + '" target="_blank" rel="noopener">' + esc(L.open) + '</a></nav>' +
      '<div class="right">' + (CH !== "hub" ? '<button class="menu-btn" id="menuBtn" type="button" aria-label="' + esc(L.menu) + '"><svg class="ic" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>' : "") +
      '<div class="lang" id="langWrap"><button class="lang-btn" id="langBtn" type="button" aria-haspopup="listbox" aria-expanded="false">' + flag(state.lang) + "<span>" + esc(cur.name) + '</span><svg class="ic" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg></button>' +
      '<ul class="lang-menu" id="langMenu" role="listbox">' + LANGS.map(function (l) { return '<li role="none"><button role="option" type="button" data-l="' + l.code + '" class="' + (l.code === state.lang ? "sel" : "") + '">' + flag(l.code) + "<span>" + esc(l.name) + "</span></button></li>"; }).join("") + "</ul></div></div></div></header>";
  }
  function footer() {
    var L = S[state.lang];
    return '<footer><div class="wrap fgrid"><div><p><strong>' + esc(L.age) + "</strong></p><p>" + esc(L.discT) + '</p><p><a href="' + chapUrl("pravni") + '">' + esc(L.disc) + '</a></p></div>' +
      '<div><p>' + esc(L.contact) + ': <a class="mailto" data-m="1"></a></p><div class="fbtns"><a class="btn primary" href="' + APP_URL + '" target="_blank" rel="noopener">' + esc(L.open) + '</a>' +
      '<a class="btn" href="' + ROOT + "pdf/navod-" + state.lang + '.pdf">' + esc(L.pdf) + '</a><a class="btn" href="' + ROOT + "tisk/?lang=" + state.lang + '">' + esc(L.all) + "</a></div></div></div></footer>";
  }
  function renderHub() {
    var H = hub(), L = S[state.lang];
    return '<main class="wrap"><section class="hero"><div class="eyebrow">' + inline(H.eyebrow) + "</div><h1>" + inline(H.title) + '</h1><p class="lead">' + inline(H.lead) + "</p>" +
      '<div class="notice">' + svg("warn") + "<div><b>" + inline(H.notice[0]) + "</b> " + inline(H.notice[1]) + "</div></div>" +
      '<div class="paths"><a class="path" href="' + chapUrl("zaklady") + '"><strong>' + inline(H.p1[0]) + "</strong><span>" + inline(H.p1[1]) + "</span><em>" + inline(H.p1[2]) + ' →</em></a>' +
      '<a class="path b2" href="' + chapUrl("rychly-start") + '"><strong>' + inline(H.p2[0]) + "</strong><span>" + inline(H.p2[1]) + "</span><em>" + inline(H.p2[2]) + " →</em></a></div>" +
      '<h2 class="sec-h">' + inline(H.contentsTitle) + '</h2><div class="cards">' + chapters().map(function (c, i) { return '<a class="card" href="' + chapUrl(c[0]) + '"><span class="n">' + (i + 1) + "</span><strong>" + inline(c[1]) + "</strong><span>" + inline(c[2]) + "</span></a>"; }).join("") + "</div>" +
      (H.extra ? blocks(H.extra) : "") + "</section></main>";
  }
  function renderChapter() {
    var L = S[state.lang], cs = chapters(), idx = -1, c = content(CH);
    cs.forEach(function (x, i) { if (x[0] === CH) idx = i; });
    var side = '<h4>' + esc(L.chapters) + "</h4>" + cs.map(function (x, i) {
      var cur = x[0] === CH;
      return '<a class="' + (cur ? "cur" : "") + '" href="' + chapUrl(x[0]) + '">' + (i + 1) + ". " + inline(x[1]) + "</a>" +
        (cur ? '<div class="toc">' + c.blocks.filter(function (b) { return b[0] === "h2"; }).map(function (b) { return '<a href="#' + b[1] + '">' + inline(b[2]) + "</a>"; }).join("") + "</div>" : "");
    }).join("");
    var prev = cs[idx - 1], next = cs[idx + 1];
    return '<main class="wrap"><div class="layout"><aside class="side" id="side">' + side + '</aside><article><div class="chead"><div class="crumb"><a href="' + ROOT + "?lang=" + state.lang + '">' + esc(L.home) + "</a> / " + (idx + 1) + ". " + inline(cs[idx][1]) + "</div><h1>" + inline(c.title) + '</h1><p class="lead">' + inline(c.lead) + "</p></div>" +
      blocks(c.blocks) + '<nav class="pn">' + (prev ? '<a href="' + chapUrl(prev[0]) + '"><small>← ' + esc(L.prev) + "</small>" + inline(prev[1]) + "</a>" : "<span></span>") + (next ? '<a href="' + chapUrl(next[0]) + '"><small>' + esc(L.next) + " →</small>" + inline(next[1]) + "</a>" : "<span></span>") + "</nav></article></div></main>";
  }
  function installSteps() {   // pro PDF / tisk: text instalace převzatý z mobilního průvodce
    var I = window.I18N && window.I18N[state.lang]; if (!I) return "";
    var host = APP_URL.replace(/^https?:\/\//, "").replace(/\/$/, "");
    function f(str) { return esc(str).replace(/\{(\w+)\}/g, function (m, k) { return k === "u" ? "<strong>" + esc(host) + "</strong>" : (I[k] !== undefined ? '<b class="ui">' + esc(I[k]) + "</b>" : m); }); }
    function list(a) { return "<ol>" + a.map(function (s) { return "<li><strong>" + f(s.t) + "</strong> – " + f(s.d) + "</li>"; }).join("") + "</ol>"; }
    return "<h2>" + esc(I.tabIos) + "</h2>" + list(I.ios) + "<h2>" + esc(I.tabAndroid) + "</h2>" + list(I.and) +
      '<p><a href="' + ROOT + "instalace/?lang=" + state.lang + '">' + esc(I.guide) + " – " + ROOT.replace("../", "") + "instalace/</a></p>";
  }
  function renderPrint() {
    var L = S[state.lang], H = hub();
    var h = '<main class="wrap"><section class="cover"><div class="eyebrow">' + esc(L.ver) + "</div><h1>" + esc(L.doc) + '</h1><p class="lead">' + inline(H.lead) + '</p><div class="notice">' + svg("warn") + "<div><b>" + inline(H.notice[0]) + "</b> " + inline(H.notice[1]) + "</div></div></section>";
    chapters().forEach(function (x, i) {
      var c = content(x[0]);
      h += '<section class="pchap" id="c-' + x[0] + '"><div class="layout"><article><div class="chead"><div class="crumb">' + (i + 1) + "/" + chapters().length + "</div><h1>" + inline(c ? c.title : x[1]) + '</h1><p class="lead">' + inline(c ? c.lead : x[2]) + "</p></div>" +
        (c ? blocks(c.blocks, x[0] + "-") : installSteps()) + "</article></div></section>";
    });
    return h + "</main>";
  }
  function fillMail() {
    var u = ["kalkulacka", "eliquidu"].join("."), d = ["seznam", "cz"].join(".");
    document.querySelectorAll("a.mailto").forEach(function (a) { a.textContent = u + "@" + d; a.href = "mailto:" + u + "@" + d; });
  }
  function render() {
    var L = S[state.lang];
    DOC.lang = state.lang;
    var body;
    if (PRINT) body = renderPrint(); else if (CH === "hub") body = renderHub(); else body = renderChapter();
    var title = CH === "hub" || PRINT ? L.doc : inline(content(CH).title).replace(/<[^>]+>/g, "") + " – " + L.doc;
    document.title = title;
    $("#app").innerHTML = (PRINT ? '<div class="bg"></div>' : header()) + body + footer();
    DOC.classList.toggle("print", PRINT);
    fillMail(); bind();
    if (location.hash) { var t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView(); }
  }
  function setLang(l) {
    state.lang = l; try { localStorage.setItem("man-lang", l); } catch (e) { }
    var u = new URL(location.href); u.searchParams.set("lang", l); history.replaceState(null, "", u.toString());
    render();
  }
  function bind() {
    var w = $("#langWrap"); if (!w) return;
    $("#langBtn").onclick = function (e) { e.stopPropagation(); w.classList.toggle("open"); $("#langBtn").setAttribute("aria-expanded", w.classList.contains("open")); };
    document.querySelectorAll("#langMenu button").forEach(function (b) { b.onclick = function () { setLang(b.getAttribute("data-l")); }; });
    document.addEventListener("click", function () { w.classList.remove("open"); });
    var mb = $("#menuBtn"); if (mb) mb.onclick = function () { $("#side").classList.toggle("open"); };
  }
  function detect() {
    var q = new URLSearchParams(location.search).get("lang"), ok = function (l) { return l && LANGS.some(function (x) { return x.code === l; }); };
    if (ok(q)) return q;
    try { var s = localStorage.getItem("man-lang"); if (ok(s)) return s; } catch (e) { }
    var n = (navigator.language || "cs").slice(0, 2).toLowerCase(); return ok(n) ? n : "cs";
  }
  state.lang = detect();
  var needed = ["hub"].concat(CH === "hub" ? [] : [CH]);
  render();
  window.__manRender = render;
})();
