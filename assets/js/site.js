/* Návod ke Kalkulačce E-liquidů – společný vykreslovač (čisté HTML/CSS/JS, bez sestavování). */
(function () {
  "use strict";
  var DOC = document.documentElement, ROOT = DOC.getAttribute("data-root") || "./", CH = DOC.getAttribute("data-chapter") || "hub", PRINT = DOC.hasAttribute("data-print");
  var APP_URL = "https://kalkulacka-e-liquidu-web.onrender.com/";
  // Číslo verze programu – JEDINÉ místo v návodu. V textech se píše {V}.
  var VERSION = window.NAVOD_VERSION || "2.7.1";
  var LATEST_URL = "https://raw.githubusercontent.com/Kalkulacka-E-liquidu/aktualizace/main/latest.json";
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
    cs: { menu: "Menu", contents: "Obsah kapitoly", chapters: "Kapitoly", next: "Další kapitola", prev: "Předchozí kapitola", home: "Návod", open: "Otevřít aplikaci", pdf: "Stáhnout návod (PDF)", disc: "Právní upozornění", discT: "Kalkulačka slouží jako pomůcka. Autor nenese odpovědnost za způsob míchání, za škody ani za chybné výpočty – podrobně v kapitole Právní upozornění.", age: "Pouze pro osoby starší 18 let.", contact: "Kontakt", top: "Nahoru", doc: "Kalkulačka E-liquidů {V} – návod", cover: "Uživatelský návod", ver: "Verze {V}", read: "Otevřít kapitolu", zoom: "Zvětšit", tap: "Kliknutím obrázek zvětšíte" },
    en: { menu: "Menu", contents: "On this page", chapters: "Chapters", next: "Next chapter", prev: "Previous chapter", home: "Manual", open: "Open the app", pdf: "Download manual (PDF)", disc: "Legal notice", discT: "The calculator is an aid only. The author accepts no responsibility for how you mix, for any harm or for incorrect calculations – see the Legal notice chapter.", age: "For persons aged 18 and over only.", contact: "Contact", top: "Back to top", doc: "E-liquid Calculator {V} – manual", cover: "User manual", ver: "Version {V}", read: "Open chapter", zoom: "Enlarge", tap: "Click an image to enlarge it" },
    de: { menu: "Menü", contents: "Auf dieser Seite", chapters: "Kapitel", next: "Nächstes Kapitel", prev: "Vorheriges Kapitel", home: "Anleitung", open: "App öffnen", pdf: "Anleitung herunterladen (PDF)", disc: "Rechtliche Hinweise", discT: "Der Rechner ist nur ein Hilfsmittel. Der Autor übernimmt keine Verantwortung für die Art des Mischens, für Schäden oder fehlerhafte Berechnungen – Details im Kapitel Rechtliche Hinweise.", age: "Nur für Personen ab 18 Jahren.", contact: "Kontakt", top: "Nach oben", doc: "E-Liquid-Rechner {V} – Anleitung", cover: "Benutzerhandbuch", ver: "Version {V}", read: "Kapitel öffnen", zoom: "Vergrößern", tap: "Zum Vergrößern auf ein Bild klicken" },
    fr: { menu: "Menu", contents: "Dans cette page", chapters: "Chapitres", next: "Chapitre suivant", prev: "Chapitre précédent", home: "Guide", open: "Ouvrir l’application", pdf: "Télécharger le guide (PDF)", disc: "Mentions légales", discT: "Le calculateur n’est qu’une aide. L’auteur n’assume aucune responsabilité quant à la façon de mélanger, aux dommages ou aux erreurs de calcul – voir le chapitre Mentions légales.", age: "Réservé aux personnes de 18 ans et plus.", contact: "Contact", top: "Haut de page", doc: "Calculateur d’e-liquides {V} – guide", cover: "Guide d’utilisation", ver: "Version {V}", read: "Ouvrir le chapitre", zoom: "Agrandir", tap: "Cliquez sur une image pour l’agrandir" },
    pl: { menu: "Menu", contents: "Na tej stronie", chapters: "Rozdziały", next: "Następny rozdział", prev: "Poprzedni rozdział", home: "Poradnik", open: "Otwórz aplikację", pdf: "Pobierz poradnik (PDF)", disc: "Informacje prawne", discT: "Kalkulator jest tylko pomocą. Autor nie ponosi odpowiedzialności za sposób mieszania, za szkody ani za błędne obliczenia – szczegóły w rozdziale Informacje prawne.", age: "Wyłącznie dla osób od 18 roku życia.", contact: "Kontakt", top: "Do góry", doc: "Kalkulator e-liquidów {V} – poradnik", cover: "Instrukcja użytkownika", ver: "Wersja {V}", read: "Otwórz rozdział", zoom: "Powiększ", tap: "Kliknij obraz, aby go powiększyć" },
    es: { menu: "Menú", contents: "En esta página", chapters: "Capítulos", next: "Capítulo siguiente", prev: "Capítulo anterior", home: "Manual", open: "Abrir la aplicación", pdf: "Descargar el manual (PDF)", disc: "Aviso legal", discT: "La calculadora es solo una ayuda. El autor no asume responsabilidad por la forma de mezclar, por daños ni por cálculos erróneos; detalles en el capítulo Aviso legal.", age: "Solo para mayores de 18 años.", contact: "Contacto", top: "Subir", doc: "Calculadora de e-liquids {V} – manual", cover: "Manual de usuario", ver: "Versión {V}", read: "Abrir capítulo", zoom: "Ampliar", tap: "Haz clic en una imagen para ampliarla" }
  };
  Object.keys(S).forEach(function (l) { Object.keys(S[l]).forEach(function (k) { S[l][k] = String(S[l][k]).replace(/\{V\}/g, VERSION); }); });
  // 2.9.4: informační cookie lišta (bez souhlasu) – na každé stránce včetně Instalace na mobil.
  var CK = {
    cs: { t: "Tento návod používá pouze nezbytné místní úložiště prohlížeče (např. uloženou volbu jazyka). Nepoužíváme sledovací cookies ani reklamu.", b: "Rozumím" },
    en: { t: "This guide uses only essential local browser storage (such as your saved language choice). We do not use tracking cookies or advertising.", b: "I understand" },
    de: { t: "Diese Anleitung verwendet nur notwendigen lokalen Browserspeicher (z. B. die gespeicherte Sprachwahl). Wir verwenden keine Tracking-Cookies und keine Werbung.", b: "Verstanden" },
    fr: { t: "Ce guide n’utilise que le stockage local essentiel du navigateur (par ex. votre choix de langue). Nous n’utilisons ni cookies de suivi ni publicité.", b: "J’ai compris" },
    pl: { t: "Ten poradnik używa tylko niezbędnej pamięci lokalnej przeglądarki (np. zapisanego języka). Nie używamy cookies śledzących ani reklam.", b: "Rozumiem" },
    es: { t: "Esta guía solo usa el almacenamiento local esencial del navegador (como tu idioma guardado). No usamos cookies de seguimiento ni publicidad.", b: "Entendido" }
  };
  var COOKIE_KEY = "man-cookies-ok";
  function cookieBanner() {
    var dismissed = false;
    try { dismissed = localStorage.getItem(COOKIE_KEY) === "1"; } catch (e) { }
    var el = document.getElementById("cookie-bar");
    if (dismissed) { if (el) el.parentNode.removeChild(el); return; }
    var c = CK[state.lang] || CK.cs;
    if (!el) {
      el = document.createElement("div");
      el.id = "cookie-bar"; el.className = "cookie-bar"; el.setAttribute("role", "note");
      document.body.appendChild(el);
    }
    el.innerHTML = '<div class="wrap cookie-wrap"><p class="cookie-txt"></p><button type="button" class="btn sm cookie-ok"></button></div>';
    el.querySelector(".cookie-txt").textContent = c.t;
    var btn = el.querySelector(".cookie-ok");
    btn.textContent = c.b;
    btn.onclick = function () { try { localStorage.setItem(COOKIE_KEY, "1"); } catch (e) { } if (el.parentNode) el.parentNode.removeChild(el); };
  }
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var state = { lang: "cs" };
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function term(k) {
    var t = (window.TERMS && window.TERMS[state.lang] && window.TERMS[state.lang][k]);
    if (t === undefined) { if (window.console) console.warn("Chybí termín:", k); t = k; }
    return t;
  }
  function inline(s) {   // [[UI termín]], **tučně**, `kód`, [text](url), {mail}
    return esc(String(s).replace(/\{V\}/g, VERSION))
      .replace(/\[\[(.+?)\]\]/g, function (m, k) { return '<b class="ui">' + esc(term(k.replace(/&amp;/g, "&").replace(/&#39;/g, "'").replace(/&quot;/g, '"'))) + "</b>"; })
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/`(.+?)`/g, "<code>$1</code>")
      .replace(/\[([^\]]+)\]\((.+?)\)/g, function (m, t, u) { return '<a href="' + u.replace(/%ROOT%/g, ROOT).replace(/%LANG%/g, state.lang) + '">' + t + "</a>"; })
      .replace(/\{mail\}/g, '<a class="mailto" data-m="1"></a>')
      .replace(/E-([Ll]iquid)/g, '<span class="nw">E-$1</span>');
  }
  function flag(c) { return '<svg class="flag" viewBox="0 0 30 20" aria-hidden="true">' + FLAGS[c] + "</svg>"; }
  var ICONS = {
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    tip: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.7.6 1 1.2 1 2.1h5c0-.9.3-1.5 1-2.1A6 6 0 0 0 12 3z"/>',
    warn: '<path d="M12 3 2 20h20L12 3z"/><path d="M12 10v5M12 18h.01"/>',
    danger: '<circle cx="12" cy="12" r="9"/><path d="M8 8l8 8M16 8l-8 8"/>'
  };
  function svg(n) { return '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">' + ICONS[n] + "</svg>"; }
  var GL = {   // ikony tlačítek a kapitol
    book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5z"/><path d="M4 19a2 2 0 0 0 2 2h13"/><path d="M9 8h6"/>',
    ext: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    dl: '<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',
    win: '<path d="M3 5.5 10.5 4.5v7H3zM12 4.3 21 3v8.5h-9zM3 12.5h7.5v7L3 18.5zM12 12.5h9V21l-9-1.3z"/>',
    usb: '<rect x="8" y="2.5" width="8" height="6" rx="1"/><path d="M10 5h.01M14 5h.01"/><path d="M6.5 8.5h11v9a4 4 0 0 1-4 4h-3a4 4 0 0 1-4-4z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 7l8.5 6.5L20.5 7"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    zoom: '<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>',
    flask: '<path d="M9 3h6M10 3v6L4.6 18.6A2 2 0 0 0 6.3 21.5h11.4a2 2 0 0 0 1.7-2.9L14 9V3"/><path d="M7.5 15h9"/>',
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7l1-8z"/>',
    screen: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
    calc: '<rect x="5" y="2.5" width="14" height="19" rx="2.5"/><path d="M8 6.5h8M8.5 11h.01M12 11h.01M15.5 11h.01M8.5 15h.01M12 15h.01M15.5 15h.01M8.5 18.5h.01M12 18.5h.01M15.5 18.5h.01"/>',
    shield: '<path d="M12 3 4.5 6v5.5c0 4.7 3.2 7.9 7.5 9.5 4.3-1.6 7.5-4.8 7.5-9.5V6L12 3z"/><path d="M9 12l2.2 2.2L15.5 10"/>',
    phone: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M10.5 18.5h3"/>',
    legal: '<path d="M12 3v18M7 21h10M5 7h14"/><path d="M5 7l-3 7a3 3 0 0 0 6 0L5 7zM19 7l-3 7a3 3 0 0 0 6 0l-3-7z"/>',
    smile: '<circle cx="12" cy="12" r="9"/><path d="M8.5 14a4.5 4.5 0 0 0 7 0M9 9.5h.01M15 9.5h.01"/>'
  };
  function gi(n, cls) { return '<svg class="ic' + (cls ? " " + cls : "") + '" viewBox="0 0 24 24" aria-hidden="true">' + GL[n] + "</svg>"; }
  var CHM = {   // barva, ikona a náhled každé kapitoly
    "novinky": { c: "#ff5f7e", i: "bolt", p: "update" },
    "zaklady": { c: "#37e08a", i: "flask", p: null },
    "rychly-start": { c: "#ff9f43", i: "bolt", p: "gate" },
    "aplikace": { c: "#3b9bff", i: "screen", p: "dash" },
    "parametry": { c: "#a77bff", i: "calc", p: "calc-result" },
    "ucet": { c: "#19d3ff", i: "shield", p: "settings" },
    "windows": { c: "#2fb4ff", i: "win", p: "win-welcome" },
    "instalace": { c: "#ff6fae", i: "phone", p: null },
    "pravni": { c: "#ffd93b", i: "legal", p: null }
  };
  function chm(slugv) { return CHM[slugv] || { c: "#19d3ff", i: "book", p: null }; }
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
      else if (t === "img") out.push('<figure class="' + (b[1] === "gate" ? "portrait" : "") + '"><a class="shot" href="' + img(b[1]) + '" target="_blank" rel="noopener"><img src="' + img(b[1]) + '" alt="' + esc(b[2]) + '" loading="lazy"></a><figcaption><span>' + inline(b[3] || b[2]) + '</span><a class="zoom" href="' + img(b[1]) + '" target="_blank" rel="noopener">' + gi("zoom") + esc(S[state.lang].zoom) + "</a></figcaption></figure>");
      else if (t === "html") out.push(b[1]);
      else if (t === "news") { out.push('<div class="note info news" data-news="1">' + svg("info") + '<div><strong class="nt">' + inline(b[1]) + '</strong><p class="news-body">' + inline(b[2]) + "</p></div></div>"); setTimeout(loadNews, 0); }
    });
    return out.join("\n");
  }
  var newsCache = null;
  function loadNews() {
    var boxes = document.querySelectorAll('[data-news]'); if (!boxes.length) return;
    var paint = function (d) {
      var notes = d && d.notes ? (d.notes[state.lang] || d.notes.cs || "") : "";
      var date = d && d.date ? new Date(d.date + "T12:00:00").toLocaleDateString(state.lang) : "";
      Array.prototype.forEach.call(boxes, function (b) {
        var t = b.querySelector(".nt"), body = b.querySelector(".news-body");
        if (!d) return;
        t.textContent = t.textContent.replace(/\s*[\d.]+\s*$/, "") + " " + d.version + (date ? " · " + date : "");
        body.outerHTML = '<ul class="news-list">' + notes.split(/\n+/).filter(Boolean).map(function (x) { return "<li>" + esc(x.replace(/^[•\-]\s*/, "")) + "</li>"; }).join("") + "</ul>";
      });
    };
    if (newsCache) return paint(newsCache);
    fetch(LATEST_URL + "?t=" + Date.now(), { cache: "no-store" }).then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) { if (d && d.version) { newsCache = d; paint(d); } }).catch(function () {});
  }
  function hub() { return window.MAN.hub[state.lang]; }
  function chapters() { return hub().chapters; }         // [[slug, title, desc], ...]
  function chapUrl(slugv) { return ROOT + slugv + "/?lang=" + state.lang; }
  function content(c) { var m = window.MAN[c]; return m && m[state.lang]; }

  function header() {
    var L = S[state.lang];
    var cur = LANGS.filter(function (l) { return l.code === state.lang; })[0];
    return '<div class="bg" aria-hidden="true"></div><header class="top"><div class="wrap top-in">' +
      '<a class="brand" href="' + ROOT + '?lang=' + state.lang + '"><img src="' + ROOT + 'assets/img/logo-drop.webp" alt="" width="46" height="46"><span class="brand-t">Kalkulačka <em>E-liquidů</em></span><span class="ver">' + VERSION + '</span></a>' +
      /* 2.8 (bod 2): horní lišta jen s většími barevnými ikonami – Návod modrá, Otevřít aplikaci zelená, Windows fialová, PORTABLE oranžová */
      /* 2.8.1 (body 8, 9): ikony s popisky – Návod, PDF | WEB, Mobil, Windows, PORTABLE; svislé čáry za verzí a před jazykem */
      '<span class="top-sep" aria-hidden="true"></span>' + topNav() +
      '<div class="right"><span class="top-sep" aria-hidden="true"></span>' + (CH !== "hub" ? '<button class="menu-btn" id="menuBtn" type="button" aria-label="' + esc(L.menu) + '"><svg class="ic" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>' : "") +
      '<div class="lang" id="langWrap"><button class="lang-btn" id="langBtn" type="button" aria-haspopup="listbox" aria-expanded="false">' + flag(state.lang) + "<span>" + esc(cur.name) + '</span><svg class="ic" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg></button>' +
      '<ul class="lang-menu" id="langMenu" role="listbox">' + LANGS.map(function (l) { return '<li role="none"><button role="option" type="button" data-l="' + l.code + '" class="' + (l.code === state.lang ? "sel" : "") + '">' + flag(l.code) + "<span>" + esc(l.name) + "</span></button></li>"; }).join("") + "</ul></div></div></div></header>";
  }
  function footer() {
    var L = S[state.lang];
    return '<footer><div class="wrap fgrid"><div class="fage"><div class="age-badge" aria-hidden="true">18+</div><div><p><strong>' + esc(L.age) + "</strong></p><p>" + esc(L.discT) + '</p><p><a class="btn sm" href="' + chapUrl("pravni") + '">' + gi("legal") + "<span>" + esc(L.disc) + '</span></a></p></div></div>' +
      '<div class="fcontact"><div class="mailcard mailcard-big">' + gi("mail") + '<div><small>' + esc(L.contact) + '</small><a class="mailto" data-m="1"></a></div></div></div></div></footer>';
  }
  function renderHub() {
    var H = hub(), L = S[state.lang], cs = chapters(), inst = cs.filter(function (x) { return x[0] === "instalace"; })[0];
    function pcard(cls, href, ic, p) {
      return '<a class="path ' + cls + '" href="' + href + '"><span class="p-ic">' + gi(ic) + '</span><strong>' + inline(p[0]) + "</strong><span class=\"p-d\">" + inline(p[1]) + '</span><span class="p-go">' + inline(p[2]) + gi("arrow") + "</span></a>";
    }
    return '<main class="wrap"><section class="hero hub-hero"><div class="hero-txt"><div class="eyebrow">' + inline(H.eyebrow) + "</div><h1>" + inline(H.title) + '</h1><p class="lead">' + inline(H.lead) + "</p>" +
      '<div class="quick"><a class="btn primary" href="' + APP_URL + '" target="_blank" rel="noopener">' + gi("ext") + "<span>" + esc(L.open) + '</span></a><a class="btn" href="' + ROOT + "pdf/navod-" + state.lang + '.pdf">' + gi("dl") + "<span>" + esc(L.pdf) + "</span></a>" + "" + "</div></div>" +
      '<div class="hero-art" aria-hidden="true"><img src="' + ROOT + 'assets/img/logo-hero.webp" alt="" width="300" height="300"></div></section>' +
      /* 2.8.1 (bod 12): žlutý rámeček 18+ odstraněn; doplnění 2.8.1: sekce Stáhnout pro Windows je dole nad patičkou */
      '<div class="paths">' + pcard("b1", chapUrl("zaklady"), "flask", H.p1) + pcard("b2", chapUrl("rychly-start"), "bolt", H.p2) + "</div>" +
      '<h2 class="sec-h">' + inline(H.contentsTitle) + '</h2><div class="cards">' + cs.map(function (c, i) {
        var m = chm(c[0]);
        return '<a class="card" style="--cc:' + m.c + '" href="' + chapUrl(c[0]) + '"><span class="c-vis' + (m.p ? " has-img" : "") + '">' + (m.p ? '<img src="' + img(m.p) + '" alt="" loading="lazy">' : "") + '<span class="c-ic">' + gi(m.i) + '</span><span class="n">' + (i + 1) + '</span></span><span class="c-body"><strong>' + inline(c[1]) + "</strong><span>" + inline(c[2]) + '</span><em class="c-go">' + esc(L.read) + gi("arrow") + "</em></span></a>";
      }).join("") + "</div>" +
      (H.extra ? blocks(H.extra) : "") + '<hr class="hub-sep">' + downloadSection(H) + "</main>";
  }
  /* 2.7.1 (bod 11): karty ke stažení pro Windows – odkazy, verze a velikost z latest.json */
  var RELEASES_URL = "https://github.com/Kalkulacka-E-liquidu/aktualizace/releases/latest";
  /* 2.7.2 (bod 18): „Všechny verze na GitHubu“ vede na seznam všech vydání */
  var RELEASES_ALL_URL = "https://github.com/Kalkulacka-E-liquidu/aktualizace/releases";
  /* 2.7.2 (bod 17): tlačítka stažení i v horní liště (s mezerou za „Otevřít aplikaci“) */
  var TOP_L = {
    cs: { home: "Návod", web: "WEB", mob: "Mobil" }, en: { home: "Manual", web: "WEB", mob: "Mobile" },
    de: { home: "Anleitung", web: "WEB", mob: "Handy" }, fr: { home: "Guide", web: "WEB", mob: "Mobile" },
    pl: { home: "Poradnik", web: "WEB", mob: "Telefon" }, es: { home: "Manual", web: "WEB", mob: "Móvil" }
  };
  function topNav() {
    var L = S[state.lang], T = TOP_L[state.lang] || TOP_L.cs;
    var inst = (chapters() || []).filter(function (x) { return x[0] === "instalace"; })[0];
    function a(cls, href, ic, label, title, ext) {
      return '<a class="top-ic ' + cls + '" href="' + href + '"' + (ext ? ' target="_blank" rel="noopener"' : "") + ' title="' + esc(title) + '">' + gi(ic) + "<span>" + esc(label) + "</span></a>";
    }
    return '<nav class="top-nav">' + a("ic-blue", ROOT + "?lang=" + state.lang, "book", T.home, L.home) +
      a("ic-red", ROOT + "pdf/navod-" + state.lang + ".pdf", "dl", "PDF", L.pdf) +
      '<span class="top-dl-gap" aria-hidden="true"></span>' +
      a("ic-green", APP_URL, "ext", T.web, L.open, true) +
      a("ic-pink top-mob", chapUrl("instalace"), "phone", T.mob, inst ? inst[1] : T.mob) +
      topDownloads() + "</nav>";
  }
  function topDownloads() {
    var D = (hub() || {}).dl; if (!D) return "";
    setTimeout(loadDownloads, 0);
    function b(key, ic, cls, t) { return '<a class="top-ic top-dl ' + cls + '" data-dl="' + key + '" href="' + RELEASES_URL + '" target="_blank" rel="noopener" title="' + esc(t[0]) + '">' + gi(ic) + "<span>" + (key === "setup" ? "Windows" : "PORTABLE") + "</span></a>"; }
    return b("setup", "win", "ic-violet", D.setup) + b("portable", "usb", "ic-orange", D.portable);
  }
  function downloadSection(H) {
    var D = H.dl; if (!D) return "";
    function card(key, ic, t) {
      return '<a class="dlcard" data-dl="' + key + '" href="' + RELEASES_URL + '" target="_blank" rel="noopener"><span class="dl-ic">' + gi(ic) + '</span><span class="dl-body"><strong>' + esc(t[0]) + "</strong><span>" + esc(t[1]) + '</span><em class="dl-meta">' + esc(D.loading) + '</em></span><span class="dl-btn">' + gi("dl") + "<span>" + esc(D.btn) + "</span></span></a>";
    }
    setTimeout(loadDownloads, 0);
    return '<section class="dlsec" id="stazeni"><h2 class="sec-h">' + gi("win") + "<span>" + esc(D.title) + '</span></h2><p class="dl-lead">' + esc(D.lead) + '</p><div class="dlcards">' + card("setup", "win", D.setup) + card("portable", "usb", D.portable) + '</div><p class="dl-links"><a href="' + chapUrl("windows") + '">' + gi("book") + esc(D.how) + '</a><a href="' + RELEASES_ALL_URL + '" target="_blank" rel="noopener">' + gi("ext") + esc(D.all) + "</a></p></section>";
  }
  function loadDownloads() {
    var D = (hub() || {}).dl; if (!D || !document.querySelector("[data-dl]")) return;
    function mb(n) { return (Number(n) / 1048576).toLocaleString(state.lang, { maximumFractionDigits: 1 }) + " MB"; }
    function paint(d) {
      document.querySelectorAll("[data-dl]").forEach(function (a) {
        var f = d && d.downloads && d.downloads[a.getAttribute("data-dl")], meta = a.querySelector(".dl-meta");
        if (f && /^https:\/\/github\.com\//.test(f.url)) { a.href = f.url; a.removeAttribute("target"); if (meta) meta.textContent = D.ver + " " + d.version + " · " + mb(f.size); else a.title = a.title.split(" · ")[0] + " · " + D.ver + " " + d.version + " · " + mb(f.size); }
        else if (meta) meta.textContent = D.na;
      });
    }
    if (newsCache) return paint(newsCache);
    fetch(LATEST_URL + "?t=" + Date.now(), { cache: "no-store" }).then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) { if (d && d.version) newsCache = d; paint(d); }).catch(function () { paint(null); });
  }
  function renderChapter() {
    var L = S[state.lang], cs = chapters(), idx = -1, c = content(CH);
    cs.forEach(function (x, i) { if (x[0] === CH) idx = i; });
    var side = '<h4>' + esc(L.chapters) + "</h4>" + cs.map(function (x, i) {
      var cur = x[0] === CH;
      return '<a class="' + (cur ? "cur" : "") + '" style="--cc:' + chm(x[0]).c + '" href="' + chapUrl(x[0]) + '"><i class="dot"></i>' + (i + 1) + ". " + inline(x[1]) + "</a>" +
        (cur ? '<div class="toc">' + c.blocks.filter(function (b) { return b[0] === "h2"; }).map(function (b) { return '<a href="#' + b[1] + '">' + inline(b[2]) + "</a>"; }).join("") + "</div>" : "");
    }).join("");
    var prev = cs[idx - 1], next = cs[idx + 1];
    var cm = chm(CH);
    return '<main class="wrap" style="--cc:' + cm.c + '"><div class="layout"><aside class="side" id="side">' + side + '</aside><article><div class="chead"><span class="ch-ic">' + gi(cm.i) + '</span><div class="ch-t"><div class="crumb"><a href="' + ROOT + "?lang=" + state.lang + '">' + esc(L.home) + "</a> / " + (idx + 1) + ". " + inline(cs[idx][1]) + "</div><h1>" + inline(c.title) + '</h1><p class="lead">' + inline(c.lead) + "</p></div></div>" +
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
    var h = '<main class="wrap"><section class="cover"><img class="cover-logo" src="' + ROOT + 'assets/img/logo-hero.webp" alt="" width="150" height="150"><div class="eyebrow">' + esc(L.ver) + "</div><h1>" + esc(L.doc) + '</h1><p class="lead">' + inline(H.lead) + '</p><div class="notice">' + svg("warn") + "<div><b>" + inline(H.notice[0]) + "</b> " + inline(H.notice[1]) + "</div></div></section>";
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
    if (!PRINT) cookieBanner();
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
