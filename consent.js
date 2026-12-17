/* Cookie consent for tsumugi.nl
   - The page <head> sets Google Consent Mode defaults (denied until the visitor allows).
   - This file shows a small banner at the bottom, stores the choice,
     and tells Google Tag Manager about it.
   - Any element with data-cookie-settings opens the banner again. */
(function () {
  var KEY = "tsumugi_consent";
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }

  function getChoice() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function saveChoice(v) {
    try { localStorage.setItem(KEY, v); } catch (e) {}
  }

  // Remove analytics / ad cookies that were set before consent was withdrawn
  function clearTrackingCookies() {
    var host = location.hostname;
    var domains = ["", host, "." + host, "." + host.replace(/^www\./, "")];
    document.cookie.split(";").forEach(function (c) {
      var name = c.split("=")[0].trim();
      if (/^(_ga|_gid|_gat|_gcl|_fbp|_fbc)/.test(name)) {
        domains.forEach(function (d) {
          document.cookie = name + "=; Max-Age=0; path=/" + (d ? "; domain=" + d : "");
        });
      }
    });
  }

  function apply(v) {
    var g = v === "granted" ? "granted" : "denied";
    gtag("consent", "update", {
      ad_storage: g,
      ad_user_data: g,
      ad_personalization: g,
      analytics_storage: g
    });
    if (g === "granted") {
      window.dataLayer.push({ event: "consent_granted" });
    } else {
      clearTrackingCookies();
    }
  }

  var css =
    ".cc{position:fixed;left:16px;bottom:16px;z-index:2147483000;max-width:420px;" +
    "background:#fff;color:#111;border:1px solid #e2e2df;box-shadow:0 6px 24px rgba(0,0,0,.08);" +
    "padding:14px 16px;font-family:\"EB Garamond\",Garamond,Georgia,serif;font-size:.9375rem;line-height:1.45}" +
    ".cc p{margin:0 0 12px}" +
    ".cc a{color:#2b3f8c;text-underline-offset:.2em}" +
    ".cc-btns{display:flex;gap:8px}" +
    ".cc button{flex:1;cursor:pointer;background:#fff;color:#111;border:1px solid #111;" +
    "padding:9px 14px;font-family:\"Josefin Sans\",Futura,\"Avenir Next\",Arial,sans-serif;" +
    "font-size:.6875rem;letter-spacing:.2em;text-transform:uppercase}" +
    ".cc button:hover{background:#111;color:#fff}" +
    ".cc button:focus-visible{outline:2px solid #2b3f8c;outline-offset:2px}" +
    "@media (max-width:560px){.cc{left:10px;right:10px;bottom:10px;max-width:none}}";

  var box = null;

  function hide() {
    if (box) { box.remove(); box = null; }
  }

  function choose(v) {
    saveChoice(v);
    apply(v);
    hide();
  }

  function show() {
    if (box) return;
    if (!document.getElementById("cc-style")) {
      var st = document.createElement("style");
      st.id = "cc-style";
      st.textContent = css;
      document.head.appendChild(st);
    }
    box = document.createElement("div");
    box.className = "cc";
    box.setAttribute("role", "region");
    box.setAttribute("aria-label", "Cookie consent");
    box.innerHTML =
      '<p>We use analytics and ad cookies to see how our site is used and to measure our ads. ' +
      '<a href="/privacy">Privacy policy</a></p>' +
      '<div class="cc-btns">' +
      '<button type="button" data-choice="denied">Decline</button>' +
      '<button type="button" data-choice="granted">Allow</button>' +
      "</div>";
    box.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-choice]");
      if (b) choose(b.getAttribute("data-choice"));
    });
    document.body.appendChild(box);
  }

  function init() {
    document.querySelectorAll("[data-cookie-settings]").forEach(function (el) {
      el.addEventListener("click", function (e) { e.preventDefault(); show(); });
    });
    var c = getChoice();
    if (c !== "granted" && c !== "denied") show();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
