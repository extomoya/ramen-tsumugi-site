/* Opens and closes the full-screen menu (#site-menu) from the top bar button (#menu-btn). */
(function () {
  var btn = document.getElementById("menu-btn");
  var menu = document.getElementById("site-menu");
  if (!btn || !menu) return;
  var closeBtn = menu.querySelector("[data-menu-close]");

  function focusables() {
    return Array.prototype.filter.call(
      menu.querySelectorAll("a[href], button"),
      function (el) { return el.offsetParent !== null; }
    );
  }
  function open() {
    menu.hidden = false;
    document.documentElement.classList.add("menu-open");
    btn.setAttribute("aria-expanded", "true");
    if (closeBtn) closeBtn.focus();
  }
  function close(returnFocus) {
    menu.hidden = true;
    document.documentElement.classList.remove("menu-open");
    btn.setAttribute("aria-expanded", "false");
    if (returnFocus) btn.focus();
  }

  btn.addEventListener("click", open);
  if (closeBtn) closeBtn.addEventListener("click", function () { close(true); });
  // Any link in the menu closes it, then the page jumps or the link opens as usual
  menu.addEventListener("click", function (e) {
    if (e.target.closest && e.target.closest("a")) close(false);
  });
  document.addEventListener("keydown", function (e) {
    if (menu.hidden) return;
    if (e.key === "Escape") { close(true); return; }
    if (e.key === "Tab") {
      var f = focusables();
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
})();
