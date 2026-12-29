/* ==========================================================================
   ClippFlow — Top Announcement Bar ("Get 2 Free Edits") & Modern Navbar
   Smart route resolver:
   - On file://, localhost, or 127.0.0.1 -> real .html paths (never 404s!)
   - On production hosts (Vercel/Netlify/Apache) -> clean URLs (/, /services, etc.)
   ========================================================================== */

(function () {
  "use strict";

  var NAV_ITEMS = [
    { label: "Home", clean: "/", file: "index.html", match: ["/", "/index.html", "index.html"] },
    { label: "Services", clean: "/services", file: "services.html", match: ["/services", "/services.html", "services.html"] },
    { label: "About", clean: "/about", file: "about.html", match: ["/about", "/about.html", "about.html"] },
    { label: "Pricing", clean: "/pricing", file: "pricing.html", match: ["/pricing", "/pricing.html", "pricing.html"] },
    { label: "Projects", clean: "/projects", file: "projects.html", match: ["/projects", "/projects.html", "projects.html"] },
    { label: "Blogs", clean: "/blogs", file: "blogs.html", match: ["/blogs", "/blogs.html", "blogs.html"] }
  ];

  function isLocalNoRewrite() {
    var proto = window.location.protocol;
    var host = (window.location.hostname || "").toLowerCase();
    return proto === "file:" || host === "localhost" || host === "127.0.0.1" || host === "";
  }

  function getRelativePrefix() {
    var path = window.location.pathname.replace(/\\/g, "/").toLowerCase();
    if (path.indexOf("/blogs/") !== -1 || path.indexOf("/projects/") !== -1) {
      return "../";
    }
    return "./";
  }

  function resolveHref(cleanPath, fileName, query) {
    var q = query ? "?" + query : "";
    if (isLocalNoRewrite()) {
      return getRelativePrefix() + fileName + q;
    }
    return cleanPath + q;
  }

  function getCurrentPath() {
    var path = window.location.pathname.replace(/\\/g, "/").toLowerCase();
    if (path.length > 1 && path.endsWith("/")) path = path.slice(0, -1);
    return path || "/";
  }

  function getCurrentFile() {
    var path = getCurrentPath();
    var parts = path.split("/");
    return parts[parts.length - 1] || "";
  }

  function isActive(item, currentPath, currentFile) {
    if (item.match.indexOf(currentPath) !== -1) return true;
    if (item.match.indexOf(currentFile) !== -1) return true;
    if (item.clean === "/" && (currentPath === "/" || currentFile === "" || currentFile === "index.html")) return true;
    if (item.clean !== "/" && currentPath.indexOf(item.clean + "/") === 0) return true;
    return false;
  }

  function updateOffset(chrome) {
    var announce = chrome.querySelector(".cf-announce");
    var barH = announce && !announce.classList.contains("is-dismissed") ? announce.offsetHeight : 0;
    document.documentElement.style.setProperty("--cf-chrome-offset", barH + "px");
  }

  function buildChrome() {
    if (document.getElementById("cf-site-chrome")) return;

    var currentPath = getCurrentPath();
    var currentFile = getCurrentFile();
    var isDismissed = false;
    try {
      isDismissed = sessionStorage.getItem("cf_announce_dismissed") === "1";
    } catch (_) {}

    var desktopLinks = NAV_ITEMS.map(function (item) {
      var cls = isActive(item, currentPath, currentFile) ? ' class="is-current"' : "";
      var href = resolveHref(item.clean, item.file);
      return '<li><a href="' + href + '"' + cls + ">" + item.label + "</a></li>";
    }).join("");

    var mobileLinks = NAV_ITEMS.map(function (item) {
      var cls = isActive(item, currentPath, currentFile) ? ' class="is-current"' : "";
      var href = resolveHref(item.clean, item.file);
      return '<a href="' + href + '"' + cls + ">" + item.label + "</a>";
    }).join("");

    var homeHref = resolveHref("/", "index.html");
    var offerHref = resolveHref("/contact", "contact.html", "offer=2-free-edits");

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
