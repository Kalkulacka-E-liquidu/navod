/* Průvodce přidáním aplikace na plochu telefonu (iOS + Android), 6 jazyků.
   Čisté HTML/CSS/JS bez sestavování – funguje přímo na GitHub Pages. */
(function () {
  "use strict";
  var I = window.I18N, LANGS = window.LANGS, APP_URL = window.APP_URL;
  var HOST = APP_URL.replace(/^https?:\/\//, "").replace(/\/$/, "");
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var state = { lang: "cs", platform: "ios" };

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function fmt(str) {                       // nahradí {zástupné} značky zvýrazněným textem
    var T = I[state.lang];
    return esc(str).replace(/\{(\w+)\}/g, function (m, k) {
      if (k === "u") return '<b class="url">' + esc(HOST) + "</b>";
      return T[k] !== undefined ? "<b>" + esc(T[k]) + "</b>" : m;
    });
  }
  function plain(str) { var d = document.createElement("div"); d.innerHTML = fmt(str); return d.textContent; }

  /* ---------- vlajky (stejné jako v aplikaci) ---------- */
  var FLAGS = {
    cs: '<rect width="30" height="20" fill="#fff"/><path d="M0 10H30V20H0Z" fill="#d7141a"/><path d="M0 0L15 10L0 20Z" fill="#11457e"/>',
    en: '<rect width="30" height="20" fill="#fff"/><path d="M0 0H30V1.55H0ZM0 3.1H30V4.65H0ZM0 6.2H30V7.75H0ZM0 9.3H30V10.85H0ZM0 12.4H30V13.95H0ZM0 15.5H30V17.05H0ZM0 18.6H30V20H0Z" fill="#b22234"/><rect width="13" height="10.8" fill="#3c3b6e"/><g fill="#fff"><circle cx="2.3" cy="2" r=".65"/><circle cx="5.1" cy="2" r=".65"/><circle cx="7.9" cy="2" r=".65"/><circle cx="10.7" cy="2" r=".65"/><circle cx="3.7" cy="4.8" r=".65"/><circle cx="6.5" cy="4.8" r=".65"/><circle cx="9.3" cy="4.8" r=".65"/><circle cx="2.3" cy="7.6" r=".65"/><circle cx="5.1" cy="7.6" r=".65"/><circle cx="7.9" cy="7.6" r=".65"/><circle cx="10.7" cy="7.6" r=".65"/></g>',
    de: '<rect width="30" height="6.67" fill="#111"/><rect y="6.67" width="30" height="6.66" fill="#d00"/><rect y="13.33" width="30" height="6.67" fill="#ffce00"/>',
    fr: '<rect width="10" height="20" fill="#0055a4"/><rect x="10" width="10" height="20" fill="#fff"/><rect x="20" width="10" height="20" fill="#ef4135"/>',
    pl: '<rect width="30" height="10" fill="#fff"/><rect y="10" width="30" height="10" fill="#dc143c"/>',
    es: '<rect width="30" height="5" fill="#aa151b"/><rect y="5" width="30" height="10" fill="#f1bf00"/><rect y="15" width="30" height="5" fill="#aa151b"/>'
  };
  function flag(c) { return '<svg class="flag" viewBox="0 0 30 20" aria-hidden="true">' + FLAGS[c] + "</svg>"; }

  /* ---------- pomocné prvky zvýraznění (souřadnice = pixely printscreenu 401×867) ---------- */
  function ring(x, y, w, h, r, cls) {
    return '<rect class="ring ' + (cls || "") + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '"/>' +
           '<rect class="ring pulse ' + (cls || "") + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '"/>';
  }
  function tap(cx, cy) {
    return '<g transform="translate(' + cx + " " + cy + ')"><circle class="tap-wave" r="11"/><circle class="tap-wave w2" r="11"/><circle class="tap-dot" r="9"/></g>';
  }
  function pill(cx, y, text, anchor) {
    var w = Math.max(84, Math.min(190, text.length * 7.6 + 26)), x = cx - w / 2;
    if (anchor === "end") x = cx - w; if (anchor === "start") x = cx;
    x = Math.max(8, Math.min(401 - w - 8, x));
    return '<g class="pill"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="26" rx="13"/><text x="' + (x + w / 2) + '" y="' + (y + 17.5) + '" text-anchor="middle" data-fit="' + (w - 16) + '">' + esc(text) + "</text></g>";
  }
  function swipe(x, y1, y2) {
    return '<g class="swipe"><path class="swipe-line" d="M' + x + " " + y1 + " V" + (y2 + 12) + '"/><path class="swipe-head" d="M' + (x - 13) + " " + (y2 + 18) + " L" + x + " " + y2 + " L" + (x + 13) + " " + (y2 + 18) + '"/><circle class="swipe-dot" cx="' + x + '" cy="' + y1 + '" r="10"/></g>';
  }
  function check(cx, cy) {
    return '<g class="done" transform="translate(' + cx + " " + cy + ')"><circle r="15"/><path d="M-6.5 0.5 L-1.8 5.2 L7 -4.6"/></g>';
  }
  function ovText(x, y, text, size, weight, fill, anchor, max) {
    return '<text class="ovt" x="' + x + '" y="' + y + '" font-size="' + size + '" font-weight="' + weight + '" fill="' + fill + '" text-anchor="' + (anchor || "start") + '" data-fit="' + max + '">' + esc(text) + "</text>";
  }

  /* ---------- iOS: zvýraznění + přeložené popisky přes skutečné printscreeny ---------- */
  function iosOverlay(n, T, loc) {
    var o = "";
    switch (n) {
      case 1: o = ring(296, 763, 74, 74, 18) + tap(333, 800) + pill(333, 724, T.tapHere); break;
      case 2: o = ring(5, 500, 328, 56, 28) + ring(326, 747, 74, 52, 26) + tap(363, 773) + pill(170, 470, T.tapHere); break;
      case 3: o = ring(94, 788, 44, 44, 22) + tap(116, 810) + pill(116, 750, T.tapHere); break;
      case 4: o = ring(95, 314, 240, 44, 16) + tap(305, 336);
        if (loc) o += ovText(150, 341.5, T.share, 17, 400, "#f2f2f7", "start", 170); break;
      case 5: o = ring(292, 719, 76, 76, 38) + tap(330, 757) + pill(310, 690, T.tapHere, "middle"); break;
      case 6: o = swipe(340, 800, 640) + pill(300, 700, T.swipeUp, "end") + ring(30, 828, 352, 44, 14);
        if (loc) o += ovText(74, 855, T.addHome, 17, 400, "#f2f2f7", "start", 280); break;
      case 7: o = ring(18, 546, 368, 54, 14) + tap(350, 574) + pill(300, 604, T.tapHere);
        if (loc) o += ovText(74, 580, T.addHome, 17, 400, "#f2f2f7", "start", 262); break;
      case 8: o = ring(300, 76, 92, 48, 24) + ring(320, 291, 68, 40, 20, "green");
        if (loc) {
          o += ovText(200, 106, T.addHome, 17, 600, "#ffffff", "middle", 198) +
               ovText(345, 106, T.add, 17, 600, "#ffffff", "middle", 70) +
               ovText(17, 317, T.webapp, 17, 400, "#f2f2f7", "start", 292) +
               ovText(17, 357, T.ovDesc[0], 12.5, 400, "#8e8e93", "start", 370) +
               ovText(17, 375, T.ovDesc[1], 12.5, 400, "#8e8e93", "start", 370);
        } break;
      case 9: o = ring(22, 74, 80, 84, 20, "green") + check(100, 80); break;
    }
    return o;
  }
  function iosPhone(n, T, loc, alt) {
    return '<img src="assets/img/ios/s' + n + "_" + (loc ? "loc" : "cs") + '.webp" width="401" height="867" alt="' + esc(alt) + '" loading="' + (n <= 3 ? "eager" : "lazy") + '" decoding="async">' +
           '<svg class="ov" viewBox="0 0 401 867" aria-hidden="true" focusable="false">' + iosOverlay(n, T, loc) + "</svg>";
  }

  /* ---------- Android: vlastní nakreslené obrazovky (Chrome) ---------- */
  function chromeIcon(cx, cy, r) {
    function pt(a, rad) { return [cx + rad * Math.cos(a * Math.PI / 180), cy + rad * Math.sin(a * Math.PI / 180)]; }
    function sec(a0, a1, c) { var p0 = pt(a0, r), p1 = pt(a1, r); return '<path d="M' + cx + " " + cy + " L" + p0[0].toFixed(1) + " " + p0[1].toFixed(1) + " A" + r + " " + r + " 0 0 1 " + p1[0].toFixed(1) + " " + p1[1].toFixed(1) + ' Z" fill="' + c + '"/>'; }
    return sec(210, 330, "#ea4335") + sec(330, 450, "#fbbc04") + sec(90, 210, "#34a853") +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 0.47) + '" fill="#fff"/><circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 0.37) + '" fill="#4285f4"/>';
  }
  function glyphIcon(x, y, s, color, kind) {
    var c = x + s / 2, d = y + s / 2, g = "";
    if (kind === "phone") g = '<path d="M' + (c - 9) + " " + (d - 10) + "h18v20h-18z M" + (c - 5) + " " + (d - 5) + 'h10" stroke="#fff" fill="none" stroke-width="2.4" stroke-linecap="round"/>';
    else if (kind === "chat") g = '<path d="M' + (c - 11) + " " + (d - 9) + "h22v15h-9l-6 6v-6h-7z" + '" fill="#fff"/>';
    else if (kind === "cam") g = '<circle cx="' + c + '" cy="' + d + '" r="9" fill="none" stroke="#fff" stroke-width="2.6"/><circle cx="' + c + '" cy="' + d + '" r="3" fill="#fff"/>';
    else if (kind === "mail") g = '<path d="M' + (c - 12) + " " + (d - 8) + "h24v16h-24z M" + (c - 12) + " " + (d - 8) + 'l12 9 12 -9" fill="none" stroke="#fff" stroke-width="2.4" stroke-linejoin="round"/>';
    else if (kind === "pin") g = '<path d="M' + c + " " + (d + 11) + " c-9-9-10-13-10-17 a10 10 0 0 1 20 0 c0 4-1 8-10 17z" + '" fill="#fff"/><circle cx="' + c + '" cy="' + (d - 6) + '" r="3.6" fill="' + color + '"/>';
    else if (kind === "gear") g = '<circle cx="' + c + '" cy="' + d + '" r="8" fill="none" stroke="#fff" stroke-width="3.2" stroke-dasharray="4 3"/><circle cx="' + c + '" cy="' + d + '" r="3.2" fill="#fff"/>';
    else if (kind === "img") g = '<path d="M' + (c - 12) + " " + (d + 9) + "l7-10 5 7 4-5 8 8z" + '" fill="#fff"/><circle cx="' + (c + 6) + '" cy="' + (d - 6) + '" r="3" fill="#fff"/>';
    else if (kind === "clock") g = '<circle cx="' + c + '" cy="' + d + '" r="11" fill="none" stroke="#fff" stroke-width="2.6"/><path d="M' + c + " " + (d - 6) + "V" + d + 'l5 3" stroke="#fff" fill="none" stroke-width="2.4" stroke-linecap="round"/>';
    return '<rect x="' + x + '" y="' + y + '" width="' + s + '" height="' + s + '" rx="' + (s * 0.3) + '" fill="' + color + '"/>' + g;
  }
  function aStatus(t) {
    return '<text x="26" y="30" class="at" font-size="14" font-weight="500" fill="#fff">' + (t || "12:30") + "</text>" +
      '<g fill="#fff"><path d="M312 22h2v6h-2z M317 19h2v9h-2z M322 16h2v12h-2z" opacity=".95"/><path d="M335 28 l5-8 a8 8 0 0 0-10 0z" opacity=".95"/><rect x="352" y="17" width="22" height="12" rx="3" fill="none" stroke="#fff" stroke-width="1.6"/><rect x="354" y="19" width="14" height="8" rx="1.5"/></g>';
  }
  var APPS = [["#e91e63", "img"], ["#546e7a", "cam"], ["#1e88e5", "mail"], ["#43a047", "pin"], ["#7e57c2", "chat"], ["#607d8b", "gear"], ["#fb8c00", "clock"], ["#00897b", "phone"], ["#5c6bc0", "img"], ["#ef5350", "cam"], ["#26a69a", "mail"], ["#8d6e63", "pin"]];
  var GRID_X = [38, 125, 212, 299], DOCK_X = [50, 132, 214, 296];
  function aHome(withNew, T) {
    var s = '<defs><linearGradient id="wp" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#15306f"/><stop offset=".55" stop-color="#0a1130"/><stop offset="1" stop-color="#2a1457"/></linearGradient><radialGradient id="wp2" cx=".3" cy=".22" r=".7"><stop offset="0" stop-color="#2f80ff" stop-opacity=".5"/><stop offset="1" stop-color="#2f80ff" stop-opacity="0"/></radialGradient></defs>' +
      '<rect width="401" height="867" fill="url(#wp)"/><rect width="401" height="867" fill="url(#wp2)"/>' + aStatus();
    for (var i = 0; i < 12; i++) {
      var col = i % 4, row = Math.floor(i / 4);
      if (withNew && i === 0) continue;
      s += glyphIcon(GRID_X[col], 110 + row * 112, 62, APPS[i][0], APPS[i][1]);
    }
    if (withNew) s += '<image href="assets/img/app-icon.png" x="38" y="110" width="62" height="62" preserveAspectRatio="xMidYMid slice" clip-path="inset(0 round 18px)"/>' +
      '<text x="69" y="190" text-anchor="middle" class="at" font-size="12" fill="#fff">E-liquidy</text>';
    s += '<rect x="22" y="752" width="357" height="86" rx="43" fill="rgba(255,255,255,.14)"/>';
    s += glyphIcon(DOCK_X[0], 766, 58, "#00897b", "phone") + '<g>' + chromeIcon(DOCK_X[1] + 29, 795, 29) + "</g>" + glyphIcon(DOCK_X[2], 766, 58, "#5c6bc0", "chat") + glyphIcon(DOCK_X[3], 766, 58, "#546e7a", "cam");
    s += '<rect x="150" y="852" width="100" height="5" rx="2.5" fill="#fff" opacity=".8"/>';
    return s;
  }
  function aChromeBar(url, withMenu) {
    return '<rect y="0" width="401" height="110" fill="#1f1f23"/>' + aStatus() +
      '<rect x="12" y="46" width="' + (withMenu ? 332 : 377) + '" height="48" rx="24" fill="#303136"/>' +
      '<g fill="none" stroke="#c4c7c5" stroke-width="2" stroke-linecap="round"><circle cx="38" cy="70" r="6"/><path d="M42.5 74.5 L47 79"/></g>' +
      '<text x="62" y="76" class="at" font-size="15" fill="#e3e3e3" data-fit="' + (withMenu ? 252 : 300) + '">' + esc(url) + "</text>" +
      (withMenu ? '<g fill="#c4c7c5"><circle cx="373" cy="58" r="3.2"/><circle cx="373" cy="70" r="3.2"/><circle cx="373" cy="82" r="3.2"/></g>' : "");
  }
  function aKeyboard() {
    var s = '<rect y="548" width="401" height="319" fill="#1c1c1f"/>', rows = ["qwertyuiop", "asdfghjkl", "zxcvbnm"], y = [566, 622, 678];
    rows.forEach(function (r, ri) {
      var kw = 34, gap = 5, n = r.length, w = n * kw + (n - 1) * gap, x0 = (401 - w) / 2;
      if (ri === 2) x0 = 8 + 48 + 6 + (401 - 8 * 2 - 48 * 2 - 12 - w) / 2;
      for (var i = 0; i < n; i++) {
        var x = x0 + i * (kw + gap);
        s += '<rect x="' + x + '" y="' + y[ri] + '" width="' + kw + '" height="48" rx="9" fill="#3a3b3f"/><text x="' + (x + kw / 2) + '" y="' + (y[ri] + 31) + '" text-anchor="middle" class="at" font-size="19" fill="#e8eaed">' + r[i] + "</text>";
      }
    });
    s += '<rect x="8" y="678" width="48" height="48" rx="9" fill="#2b2c30"/><rect x="345" y="678" width="48" height="48" rx="9" fill="#2b2c30"/>' +
      '<rect x="8" y="734" width="52" height="52" rx="26" fill="#2b2c30"/><text x="34" y="766" text-anchor="middle" class="at" font-size="14" fill="#e8eaed">?123</text>' +
      '<rect x="68" y="734" width="38" height="52" rx="14" fill="#3a3b3f"/><text x="87" y="768" text-anchor="middle" class="at" font-size="18" fill="#e8eaed">,</text>' +
      '<rect x="114" y="734" width="170" height="52" rx="26" fill="#3a3b3f"/>' +
      '<rect x="292" y="734" width="38" height="52" rx="14" fill="#3a3b3f"/><text x="311" y="768" text-anchor="middle" class="at" font-size="18" fill="#e8eaed">.</text>' +
      '<circle cx="364" cy="760" r="26" fill="#8ab4f8"/><path d="M353 760h20 M365 752 l9 8 -9 8" stroke="#0b2a5a" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<rect x="150" y="852" width="100" height="5" rx="2.5" fill="#fff" opacity=".7"/>';
    return s;
  }
  function aPage(top, h) { return '<image href="assets/img/app-page.webp" x="0" y="' + top + '" width="401" height="' + h + '" preserveAspectRatio="xMidYMid slice"/>'; }
  var SKEL = [150, 110, 128, 100, 138, 118, 96, 124, 108];
  function aMenu(T) {
    var s = aChromeBar(HOST, true) + aPage(110, 757) + '<rect y="0" width="401" height="867" fill="#000" opacity=".5"/>' +
      '<rect x="104" y="62" width="285" height="500" rx="20" fill="#2b2d31" stroke="#44474c" stroke-width="1"/>';
    for (var i = 0; i < 9; i++) {
      var y = 76 + i * 52;
      if (i === 6) {
        s += '<rect x="112" y="' + y + '" width="269" height="46" rx="12" fill="#3b3e44"/>' +
          '<g fill="none" stroke="#8ab4f8" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="127" y="' + (y + 11) + '" width="16" height="24" rx="3"/><path d="M135 ' + (y + 17) + "v8 M131.5 " + (y + 22) + 'l3.5 3.5 3.5 -3.5"/></g>' +
          '<text x="160" y="' + (y + 30) + '" class="at" font-size="16" font-weight="500" fill="#fff" data-fit="214">' + esc(T.install) + "</text>";
      } else {
        s += '<rect x="127" y="' + (y + 12) + '" width="20" height="20" rx="5" fill="#4a4d54"/><rect x="160" y="' + (y + 18) + '" width="' + SKEL[i] + '" height="9" rx="4.5" fill="#4a4d54"/>';
      }
    }
    return s;
  }
  function aDialog(T) {
    var s = aChromeBar(HOST, true) + aPage(110, 757) + '<rect y="0" width="401" height="867" fill="#000" opacity=".62"/>' +
      '<rect x="30" y="300" width="341" height="270" rx="28" fill="#2b2d31"/>' +
      '<text x="58" y="354" class="at" font-size="22" fill="#fff" data-fit="285">' + esc(T.install) + "</text>" +
      '<image href="assets/img/app-icon.png" x="58" y="384" width="54" height="54" preserveAspectRatio="xMidYMid slice" clip-path="inset(0 round 14px)"/>' +
      '<text x="126" y="406" class="at" font-size="16" fill="#fff" data-fit="225">Kalkulačka E-liquidů</text>' +
      '<text x="126" y="430" class="at" font-size="12.5" fill="#9aa0a6" data-fit="225">' + esc(HOST) + "</text>" +
      '<text x="148" y="529" text-anchor="middle" class="at" font-size="16" font-weight="500" fill="#8ab4f8" data-fit="100">' + esc(T.cancel) + "</text>" +
      '<rect x="196" y="500" width="162" height="46" rx="23" fill="#8ab4f8"/>' +
      '<text x="270" y="529" text-anchor="middle" class="at" font-size="16" font-weight="500" fill="#0b2a5a" data-fit="120">' + esc(T.installBtn) + "</text>";
    return s;
  }
  function androidScene(n, T) {
    var s = "";
    switch (n) {
      case 1: s = aHome(false, T); break;
      case 2: s = '<rect width="401" height="867" fill="#131316"/>' + aChromeBar(HOST, false) +
        '<g fill="none" stroke="#9aa0a6" stroke-width="2" stroke-linecap="round"><circle cx="30" cy="148" r="6"/><path d="M34.5 152.5 L39 157"/></g>' +
        '<text x="60" y="154" class="at" font-size="15" fill="#e3e3e3" data-fit="320">' + esc(HOST) + "</text>" + aKeyboard(); break;
      case 3: s = aChromeBar(HOST, true) + aPage(110, 757) + '<rect y="867" width="401" height="0"/><rect x="150" y="852" width="100" height="5" rx="2.5" fill="#fff" opacity=".7"/>'; break;
      case 4: s = aMenu(T); break;
      case 5: s = aDialog(T); break;
      case 6: s = aHome(true, T) + '<rect x="20" y="690" width="361" height="52" rx="14" fill="#e3e3e8"/><text x="40" y="722" class="at" font-size="15" fill="#1b1b1f" data-fit="320">' + esc(T.installed) + "</text>"; break;
      case 7: s = '<rect width="401" height="867" fill="#050b17"/>' + '<image href="assets/img/app-page.webp" x="0" y="44" width="401" height="780" preserveAspectRatio="xMidYMid slice"/>' + aStatus() + '<rect x="150" y="852" width="100" height="5" rx="2.5" fill="#fff" opacity=".7"/>'; break;
    }
    return s;
  }
  function androidOverlay(n, T) {
    switch (n) {
      case 1: return ring(120, 758, 82, 82, 24) + tap(161, 797) + pill(161, 722, T.tapHere);
      case 2: return ring(332, 732, 64, 56, 28) + tap(364, 760) + pill(240, 796, T.tapHere);
      case 3: return ring(348, 44, 50, 52, 26) + tap(373, 70) + pill(300, 108, T.tapHere);
      case 4: return ring(110, 386, 273, 50, 14) + tap(352, 411);
      case 5: return ring(192, 496, 170, 54, 27) + tap(344, 523);
      case 6: return ring(32, 102, 78, 78, 22, "green") + check(106, 106);
      case 7: return check(366, 76);
    }
    return "";
  }
  function androidPhone(n, T, alt) {
    return '<svg class="scene android-font" viewBox="0 0 401 867" role="img" aria-label="' + esc(alt) + '"><g>' + androidScene(n, T) + '</g><g class="ov-g" aria-hidden="true">' + androidOverlay(n, T) + "</g></svg>";
  }

  /* ---------- sestavení stránky ---------- */
  function stepCard(n, plat, T, item) {
    var title = fmt(item.t), alt = T.step + " " + n + ": " + plain(item.t);
    var phone = plat === "ios" ? iosPhone(n, T, state.lang !== "cs", alt) : androidPhone(n, T, alt);
    return '<article class="step" id="' + plat + "-" + n + '"><div class="phone-col"><div class="phone-wrap"><div class="phone ' + plat + '">' + phone + '</div><span class="badge-n" aria-hidden="true">' + n + '</span></div></div>' +
      '<div class="step-body"><div class="step-no">' + esc(T.step) + " " + n + "</div><h3>" + title + "</h3><p>" + fmt(item.d) + "</p></div></article>";
  }
  var ICONS = {
    home: '<path d="M3 11.5 12 4l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    store: '<path d="M12 4v10m0 0-4-4m4 4 4-4M5 19h14"/><path d="M4 4l16 16" opacity=".0"/>',
    cloud: '<path d="M7 18a4 4 0 0 1-.6-7.9A6 6 0 0 1 18 9.5 4.3 4.3 0 0 1 17.5 18z"/><path d="M12 15v-5m-2.2 2.4L12 10.2l2.2 2.2"/>',
    shield: '<path d="M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5L15.5 10"/>',
    devices: '<rect x="8" y="5" width="13" height="10" rx="1.5"/><rect x="3" y="9" width="7" height="11" rx="1.5"/><path d="M13 19h6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', phone: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M10.5 18.5h3"/>',
    chev: '<path d="M6 9l6 6 6-6"/>', copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h8"/>', ext: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>', bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/>'
  };
  function ic(k, cls) { return '<svg class="ic ' + (cls || "") + '" viewBox="0 0 24 24" aria-hidden="true">' + ICONS[k] + "</svg>"; }
  var ANDROID_LOGO = '<svg class="ic fill" viewBox="0 0 24 24" aria-hidden="true"><path d="M17.6 9.5a5.6 5.6 0 0 0-11.2 0zM8.9 6.9l-1.3-2.2m7.5 2.2 1.3-2.2M6.4 10.5v6a1 1 0 0 0 1 1h.9v3a1.2 1.2 0 0 0 2.4 0v-3h2.6v3a1.2 1.2 0 0 0 2.4 0v-3h.9a1 1 0 0 0 1-1v-6zM4.3 10.5a1.2 1.2 0 0 0-1.2 1.2v4a1.2 1.2 0 0 0 2.4 0v-4a1.2 1.2 0 0 0-1.2-1.2zm15.4 0a1.2 1.2 0 0 0-1.2 1.2v4a1.2 1.2 0 0 0 2.4 0v-4a1.2 1.2 0 0 0-1.2-1.2z"/></svg>';

  function render() {
    var T = I[state.lang], plat = state.platform;
    document.documentElement.lang = state.lang;
    document.title = T.docTitle;
    var md = document.querySelector('meta[name="description"]'); if (md) md.setAttribute("content", T.desc);
    var og = document.querySelector('meta[property="og:title"]'); if (og) og.setAttribute("content", T.docTitle);
    topNav(T);
    function nw(x) { return esc(x).replace(/(\S*E-[Ll]iquid\S*)/g, '<span class="nw">$1</span>'); }
    $("#heroTitle").innerHTML = nw(T.heroA) + ' <span class="glow">' + nw(T.heroB) + "</span> " + nw(T.heroC);
    $("#heroSub").textContent = T.heroSub;
    $("#openApp").querySelector("span").textContent = T.open;
    $("#copyBtn").querySelector("span").textContent = T.copy;
    $("#qrT").textContent = T.qrTitle; $("#qrD").textContent = T.qrText;
    $("#tabIos").querySelector("span").textContent = T.tabIos; $("#tabAnd").querySelector("span").textContent = T.tabAndroid;
    $("#tabs").setAttribute("aria-label", T.platformLabel);
    $("#tabIos").setAttribute("aria-selected", plat === "ios"); $("#tabAnd").setAttribute("aria-selected", plat === "android");
    $("#tabIos").classList.toggle("on", plat === "ios"); $("#tabAnd").classList.toggle("on", plat === "android");
    $("#timeChip").querySelector("span").textContent = T.time;
    $("#stepsHead").textContent = plat === "ios" ? T.iosHead : T.andHead;
    var items = plat === "ios" ? T.ios : T.and;
    $("#steps").className = "steps " + plat;
    $("#steps").innerHTML = items.map(function (it, i) { return stepCard(i + 1, plat, T, it); }).join("");
    var tips = plat === "ios" ? T.tipsIos : T.tipsAnd;
    $("#tipT").textContent = T.tipTitle;
    $("#tipList").innerHTML = tips.map(function (t) { return "<li>" + fmt(t) + "</li>"; }).join("");
    var bi = ["home", "store", "cloud", "shield", "devices"];
    $("#benefits").innerHTML = T.benefits.map(function (b, i) { return '<li>' + ic(bi[i]) + "<span>" + esc(b) + "</span></li>"; }).join("");
    $("#faqT").textContent = T.faqTitle;
    $("#faq").innerHTML = T.faq.map(function (f) { return "<details><summary><span>" + fmt(f.q) + "</span>" + ic("chev", "chev") + "</summary><p>" + fmt(f.a) + "</p></details>"; }).join("");
    $("#footT").textContent = T.footer; manualLinks();
    $("#langBtn").innerHTML = flag(state.lang) + "<span>" + esc(LANGS.filter(function (l) { return l.code === state.lang; })[0].name) + "</span>" + ic("chev");
    $("#langBtn").setAttribute("aria-label", T.langLabel + ": " + state.lang.toUpperCase());
    $("#langMenu").innerHTML = LANGS.map(function (l) {
      return '<li role="none"><button role="option" type="button" data-l="' + l.code + '" aria-selected="' + (l.code === state.lang) + '" class="' + (l.code === state.lang ? "sel" : "") + '">' + flag(l.code) + "<span>" + esc(l.name) + "</span></button></li>";
    }).join("");
    fitTexts();
  }
  function fitTexts() {                      // dlouhé přeložené popisky se zúží, aby se vešly do printscreenu
    requestAnimationFrame(function () {
      document.querySelectorAll("svg text[data-fit]").forEach(function (t) {
        t.removeAttribute("textLength"); t.removeAttribute("lengthAdjust");
        var max = parseFloat(t.getAttribute("data-fit")), w = 0;
        try { w = t.getComputedTextLength(); } catch (e) {}
        if (w > max) { t.setAttribute("textLength", max); t.setAttribute("lengthAdjust", "spacingAndGlyphs"); }
      });
    });
  }

  /* ---------- zjištění jazyka a telefonu ---------- */

  var LEG = {
    cs: { back: "← Zpět na návod", age: "Pouze pro osoby starší 18 let.", disc: "Právní upozornění a kontakt" },
    en: { back: "← Back to the manual", age: "For persons aged 18 and over only.", disc: "Legal notice and contact" },
    de: { back: "← Zurück zur Anleitung", age: "Nur für Personen ab 18 Jahren.", disc: "Rechtliche Hinweise und Kontakt" },
    fr: { back: "← Retour au guide", age: "Réservé aux personnes de 18 ans et plus.", disc: "Mentions légales et contact" },
    pl: { back: "← Wróć do poradnika", age: "Wyłącznie dla osób od 18 roku życia.", disc: "Informacje prawne i kontakt" },
    es: { back: "← Volver al manual", age: "Solo para mayores de 18 años.", disc: "Aviso legal y contacto" }
  };
  /* 2.8.1 (body 8–10): stejná horní lišta jako v návodu – ikony s popisky */
  var TOP_L = {
    cs: { home: "Návod", web: "WEB", mob: "Mobil", homeT: "Návod", pdfT: "Stáhnout návod (PDF)", webT: "Otevřít aplikaci", win: "Windows – instalace", port: "Windows – PORTABLE" },
    en: { home: "Manual", web: "WEB", mob: "Mobile", homeT: "Manual", pdfT: "Download the manual (PDF)", webT: "Open the app", win: "Windows – installer", port: "Windows – PORTABLE" },
    de: { home: "Anleitung", web: "WEB", mob: "Handy", homeT: "Anleitung", pdfT: "Anleitung herunterladen (PDF)", webT: "App öffnen", win: "Windows – Installation", port: "Windows – PORTABLE" },
    fr: { home: "Guide", web: "WEB", mob: "Mobile", homeT: "Guide", pdfT: "Télécharger le guide (PDF)", webT: "Ouvrir l’application", win: "Windows – installation", port: "Windows – PORTABLE" },
    pl: { home: "Poradnik", web: "WEB", mob: "Telefon", homeT: "Poradnik", pdfT: "Pobierz poradnik (PDF)", webT: "Otwórz aplikację", win: "Windows – instalacja", port: "Windows – PORTABLE" },
    es: { home: "Manual", web: "WEB", mob: "Móvil", homeT: "Manual", pdfT: "Descargar el manual (PDF)", webT: "Abrir la aplicación", win: "Windows – instalación", port: "Windows – PORTABLE" }
  };
  var TOP_ICONS = {
    book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5z"/><path d="M4 19a2 2 0 0 0 2 2h13"/><path d="M9 8h6"/>',
    dl: '<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',
    ext: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    phone: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M10.5 18.5h3"/>',
    win: '<path d="M3 5.5 10.5 4.5v7H3zM12 4.3 21 3v8.5h-9zM3 12.5h7.5v7L3 18.5zM12 12.5h9V21l-9-1.3z"/>',
    usb: '<rect x="8" y="2.5" width="8" height="6" rx="1"/><path d="M10 5h.01M14 5h.01"/><path d="M6.5 8.5h11v9a4 4 0 0 1-4 4h-3a4 4 0 0 1-4-4z"/>'
  };
  function topNav(T) {
    var L = TOP_L[state.lang] || TOP_L.cs, REL = "https://github.com/Kalkulacka-E-liquidu/aktualizace/releases/latest";
    function a(cls, href, k, label, title, ext) {
      return '<a class="top-ic ' + cls + '" href="' + href + '"' + (ext ? ' target="_blank" rel="noopener"' : "") + ' title="' + esc(title) + '"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true">' + TOP_ICONS[k] + "</svg><span>" + esc(label) + "</span></a>";
    }
    var n = $("#topNav"); if (!n) return;
    n.innerHTML = a("ic-blue", "../?lang=" + state.lang, "book", L.home, L.homeT) +
      a("ic-red", "../pdf/navod-" + state.lang + ".pdf", "dl", "PDF", L.pdfT) +
      '<span class="top-dl-gap" aria-hidden="true"></span>' +
      a("ic-green", APP_URL, "ext", L.web, L.webT, true) +
      a("ic-pink cur", "./?lang=" + state.lang, "phone", L.mob, T.guide) +
      a("ic-violet top-dl", REL, "win", "Windows", L.win, true) +
      a("ic-orange top-dl", REL, "usb", "PORTABLE", L.port, true);
  }
  function manualLinks() {
    var L = LEG[state.lang];
    var b = $("#backMan"); if (b) { b.textContent = L.back; b.href = "../?lang=" + state.lang; }
    var br = $(".brand"); if (br) br.href = "../?lang=" + state.lang;
    var f = $("#footLegal"); if (f) f.innerHTML = " · " + esc(L.age) + ' <a href="../pravni/?lang=' + state.lang + '">' + esc(L.disc) + "</a>";
  }
  function detectLang() {
    var q = new URLSearchParams(location.search).get("lang");
    if (q && I[q.slice(0, 2).toLowerCase()]) return q.slice(0, 2).toLowerCase();
    try { var s = (localStorage.getItem("man-lang")||localStorage.getItem("guide-lang")); if (s && I[s]) return s; } catch (e) {}
    var list = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || "en"];
    for (var i = 0; i < list.length; i++) { var c = String(list[i]).slice(0, 2).toLowerCase(); if (I[c]) return c; }
    return "en";
  }
  function detectPlatform() {
    var h = (location.hash || "").replace("#", ""), p = new URLSearchParams(location.search).get("p");
    if (h === "android" || p === "android") return "android"; if (h === "ios" || p === "ios") return "ios";
    return /android/i.test(navigator.userAgent) ? "android" : "ios";
  }
  function setLang(c) {
    state.lang = c; try { localStorage.setItem("man-lang", c); localStorage.setItem("guide-lang", c); } catch (e) {}
    var u = new URL(location.href); u.searchParams.set("lang", c); history.replaceState(null, "", u);
    render();
  }
  function setPlatform(p) {
    state.platform = p; var u = new URL(location.href); u.hash = p; history.replaceState(null, "", u); render();
  }

  /* ---------- události ---------- */
  function init() {
    state.lang = detectLang(); state.platform = detectPlatform();
    $("#openApp").setAttribute("href", APP_URL);
    $("#qrImg").setAttribute("src", "assets/img/qr.svg");
    $("#tabIos").addEventListener("click", function () { setPlatform("ios"); });
    $("#tabAnd").addEventListener("click", function () { setPlatform("android"); });
    var lb = $("#langBtn"), lm = $("#langMenu"), lw = $("#langWrap");
    lb.addEventListener("click", function (e) { e.stopPropagation(); var o = lw.classList.toggle("open"); lb.setAttribute("aria-expanded", o); });
    lm.addEventListener("click", function (e) { var b = e.target.closest("button[data-l]"); if (b) { lw.classList.remove("open"); lb.setAttribute("aria-expanded", false); setLang(b.getAttribute("data-l")); } });
    document.addEventListener("click", function () { lw.classList.remove("open"); lb.setAttribute("aria-expanded", false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") { lw.classList.remove("open"); lb.setAttribute("aria-expanded", false); } });
    $("#copyBtn").addEventListener("click", function () {
      var T = I[state.lang], span = this.querySelector("span"), self = this;
      function done() { span.textContent = T.copied; self.classList.add("ok"); setTimeout(function () { span.textContent = T.copy; self.classList.remove("ok"); }, 1800); }
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(APP_URL).then(done, fallback); else fallback();
      function fallback() { var t = document.createElement("textarea"); t.value = APP_URL; t.style.position = "fixed"; t.style.opacity = "0"; document.body.appendChild(t); t.select(); try { document.execCommand("copy"); } catch (e) {} t.remove(); done(); }
    });
    window.addEventListener("hashchange", function () { var p = detectPlatform(); if (p !== state.platform) { state.platform = p; render(); } });
    render();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
  window.__guide = { state: state, render: render, setLang: setLang, setPlatform: setPlatform };
})();
