/* ClippFlow shared announcement bar and navigation. */

(function () {
  "use strict";

  var NAV_ITEMS = [
    { label: "Home", clean: "/" },
    { label: "Services", clean: "/services/" },
    { label: "About", clean: "/about/" },
    { label: "Pricing", clean: "/pricing/" },
    { label: "Projects", clean: "/projects/" },
    { label: "Editing guides", clean: "/blogs/" },
    { label: "Contact", clean: "/contact/" }
  ];

  function resolveHref(path, query) {
    var q = query ? "?" + query : "";
    return window.CF_URL(path + q);
  }

  function getCurrentPath() {
    var pageRoute = document.body.getAttribute("data-cf-route");
    if (window.location.protocol === "file:" && pageRoute) return pageRoute.toLowerCase();
    var path = window.location.pathname.replace(/\\/g, "/").toLowerCase();
    if (path.length > 1 && path.endsWith("/")) path = path.slice(0, -1);
    return path || "/";
  }

  function isActive(item, currentPath) {
    var itemPath = item.clean.length > 1 ? item.clean.replace(/\/$/, "") : item.clean;
    return itemPath === "/" ? currentPath === "/" : currentPath === itemPath || currentPath.indexOf(itemPath + "/") === 0;
  }

  function updateOffset(chrome) {
    var announce = chrome.querySelector(".cf-announce");
    var barH = announce && !announce.classList.contains("is-dismissed") ? announce.offsetHeight : 0;
    document.documentElement.style.setProperty("--cf-chrome-offset", barH + "px");
  }

  function buildChrome() {
    if (document.getElementById("cf-site-chrome")) return;

    var currentPath = getCurrentPath();
    var isDismissed = false;
    try {
      isDismissed = sessionStorage.getItem("cf_announce_dismissed") === "1";
    } catch (_) {}

    var desktopLinks = NAV_ITEMS.map(function (item) {
      var active = isActive(item, currentPath);
      var cls = active ? ' class="is-current" aria-current="page"' : "";
      var href = resolveHref(item.clean);
      return '<li><a href="' + href + '"' + cls + ">" + item.label + "</a></li>";
    }).join("");

    var mobileLinks = NAV_ITEMS.map(function (item) {
      var active = isActive(item, currentPath);
      var cls = active ? ' class="is-current" aria-current="page"' : "";
      var href = resolveHref(item.clean);
      return '<a href="' + href + '"' + cls + ">" + item.label + "</a>";
    }).join("");

    var offerHref = resolveHref("/contact/", "offer=2-free-edits");
    var homeHref = resolveHref("/");
    var header = document.createElement("div");
    header.id = "cf-site-chrome";
    header.innerHTML =
      '<div class="cf-announce' + (isDismissed ? " is-dismissed" : "") + '" role="region" aria-label="Special offer">' +
        '<span class="cf-announce-badge">Free Trial</span>' +
        '<span>Get <strong>2 Free Edits</strong> — test our studio quality with zero obligation.</span>' +
        '<a class="cf-announce-link" href="' + offerHref + '">Claim now &rarr;</a>' +
        '<button type="button" class="cf-announce-close" aria-label="Dismiss announcement">' +
          '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
            '<line x1="18" y1="6" x2="6" y2="18"></line>' +
            '<line x1="6" y1="6" x2="18" y2="18"></line>' +
          '</svg>' +
        '</button>' +
      '</div>' +
      '<nav class="cf-navbar" aria-label="Primary navigation">' +
        '<div class="cf-nav-inner">' +
          '<a class="cf-nav-brand" href="' + homeHref + '">' +
            '<span class="cf-nav-logo-mark" aria-hidden="true">' +
              '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">' +
                '<rect x="3" y="3" width="18" height="18" rx="4"></rect>' +
                '<circle cx="9" cy="9" r="2"></circle>' +
                '<path d="M21 15l-5-5L5 21"></path>' +
              '</svg>' +
            '</span>' +
            '<span>ClippFlow</span>' +
          '</a>' +
          '<ul class="cf-nav-links">' + desktopLinks + '</ul>' +
          '<div class="cf-nav-actions">' +
            '<a class="cf-nav-cta" href="' + offerHref + '">' +
              '<span>Get 2 Free Edits</span>' +
              '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
                '<line x1="5" y1="12" x2="19" y2="12"></line>' +
                '<polyline points="12 5 19 12 12 19"></polyline>' +
              '</svg>' +
            '</a>' +
            '<button type="button" class="cf-nav-toggle" aria-label="Toggle navigation menu" aria-expanded="false">' +
              '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
                '<line x1="3" y1="6" x2="21" y2="6"></line>' +
                '<line x1="3" y1="12" x2="21" y2="12"></line>' +
                '<line x1="3" y1="18" x2="21" y2="18"></line>' +
              '</svg>' +
            '</button>' +
          '</div>' +
        '</div>' +
      '</nav>' +
      '<div class="cf-mobile-menu" id="cf-mobile-menu">' +
        mobileLinks +
        '<a class="cf-mobile-cta" href="' + offerHref + '">Get 2 Free Edits &rarr;</a>' +
      '</div>';

    document.body.insertBefore(header, document.body.firstChild);
    document.body.classList.add("cf-has-chrome");

    var closeBtn = header.querySelector(".cf-announce-close");
    var announce = header.querySelector(".cf-announce");
    if (closeBtn && announce) {
      closeBtn.addEventListener("click", function () {
        announce.classList.add("is-dismissed");
        try { sessionStorage.setItem("cf_announce_dismissed", "1"); } catch (_) {}
        updateOffset(header);
      });
    }

    var toggle = header.querySelector(".cf-nav-toggle");
    var mobileMenu = header.querySelector(".cf-mobile-menu");
    if (toggle && mobileMenu) {
      toggle.addEventListener("click", function () {
        var open = mobileMenu.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
      });
      mobileMenu.addEventListener("click", function (event) {
        if (event.target.closest("a")) {
          mobileMenu.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
        }
      });
    }

    function onScroll() {
      header.classList.toggle("is-scrolled", window.scrollY > 16);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", function () { updateOffset(header); });
    onScroll();
    updateOffset(header);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", buildChrome);
  } else {
    buildChrome();
  }
})();
