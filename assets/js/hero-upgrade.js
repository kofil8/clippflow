/* ClippFlow homepage photo-editing hero and accessible comparison slider. */

(function () {
  "use strict";

  var HERO_MEDIA = {
    before: "/images/services-02.avif",
    after: "/images/services-02.avif",
    beforeFilter: "grayscale(0.35) brightness(0.82) contrast(0.86) saturate(0.55) sepia(0.14)"
  };

  function route(path, query) {
    var q = query ? "?" + query : "";
    return window.CF_URL(path + q);
  }

  function buildHero() {
    var wrap = document.createElement("div");
    wrap.id = "cf-hero-upgrade";
    wrap.innerHTML =
      '<div class="cf-hero-grid">' +
        '<div class="cf-hero-left">' +
          '<div class="cf-hero-eyebrow">' +
            '<span class="cf-hero-dot" aria-hidden="true"></span>' +
            '<span>24-Hour E-Commerce Photo Editing</span>' +
          '</div>' +
          '<h1 class="cf-hero-h1">' +
            'Studio-Grade Product Edits.<br>' +
            '<span class="cf-hero-bbox">' +
              'Delivered Fast.' +
              '<span class="cf-hero-handle cf-hero-handle--tl" aria-hidden="true"></span>' +
              '<span class="cf-hero-handle cf-hero-handle--tr" aria-hidden="true"></span>' +
              '<span class="cf-hero-handle cf-hero-handle--bl" aria-hidden="true"></span>' +
              '<span class="cf-hero-handle cf-hero-handle--br" aria-hidden="true"></span>' +
            '</span>' +
          '</h1>' +
          '<p class="cf-hero-sub">Pixel-accurate clipping paths, ghost mannequins, and color-matched retouching for Shopify, Amazon, and DTC brands—from $0.39/image.</p>' +
          '<div class="cf-hero-actions">' +
            '<a class="cf-hero-btn cf-hero-btn--primary" href="' + route("/contact/", "offer=2-free-edits") + '">' +
              '<span>Get 2 Free Edits</span>' +
              '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>' +
            '</a>' +
            '<a class="cf-hero-btn cf-hero-btn--secondary" href="' + route("/pricing/") + '">' +
              '<span>See Pricing</span>' +
              '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>' +
            '</a>' +
          '</div>' +
          '<p class="cf-hero-proof">99.9% edge accuracy &middot; RAW, PSD &amp; PNG ready &middot; No contract required</p>' +
          '<div class="cf-hero-logos-wrap" aria-label="Marketplace ready">' +
            '<p class="cf-hero-logos-label">Ready for every storefront &amp; marketplace</p>' +
            '<div class="cf-hero-logos">' +
              '<span class="cf-hero-logo-item">Shopify</span>' +
              '<span class="cf-hero-logo-item">Amazon</span>' +
              '<span class="cf-hero-logo-item">Etsy</span>' +
              '<span class="cf-hero-logo-item">WooCommerce</span>' +
              '<span class="cf-hero-logo-item">Magento</span>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="cf-hero-right">' +
          '<div class="cf-hero-preview" style="--cf-hero-split:48%;" data-hero-ba>' +
            '<img src="' + window.CF_URL(HERO_MEDIA.before) + '" alt="Original photo-editing sample image" style="filter:' + HERO_MEDIA.beforeFilter + ';">' +
            '<div class="cf-hero-after-layer">' +
              '<img src="' + window.CF_URL(HERO_MEDIA.after) + '" alt="Illustrative edited-style preview of the sample image">' +
            '</div>' +
            '<span class="cf-hero-pill cf-hero-pill--before" aria-hidden="true">Original</span>' +
            '<span class="cf-hero-pill cf-hero-pill--after" aria-hidden="true">Preview</span>' +
            '<div class="cf-hero-divider" aria-hidden="true"></div>' +
            '<button type="button" class="cf-hero-slider-handle" role="slider" aria-label="Compare the original with an illustrative product-edit preview" aria-valuemin="0" aria-valuemax="100" aria-valuenow="48" data-hero-handle>' +
              '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
                '<path d="M15 18l-6-6 6-6" transform="translate(-4, 0)"></path>' +
                '<path d="M9 18l6-6-6-6" transform="translate(4, 0)"></path>' +
              '</svg>' +
            '</button>' +
          '</div>' +
          '<p class="cf-hero-preview-note">Illustrative visual preview—not an actual client before-and-after.</p>' +
          '<div class="cf-hero-stat cf-hero-stat--top">' +
            '<span class="cf-hero-stat-num">50M+</span>' +
            '<span class="cf-hero-stat-label">Total Photos Edited</span>' +
          '</div>' +
          '<div class="cf-hero-stat cf-hero-stat--bottom">' +
            '<span class="cf-hero-stat-num">3.5x</span>' +
            '<span class="cf-hero-stat-label">Faster Catalog Launch</span>' +
          '</div>' +
        '</div>' +
      '</div>';

    return wrap;
  }

  function wireSlider(wrap) {
    var frame = wrap.querySelector("[data-hero-ba]");
    var handle = wrap.querySelector("[data-hero-handle]");
    if (!frame || !handle) return;

    var current = 48;
    var dragging = false;

    function setPct(pct) {
      current = Math.min(100, Math.max(0, Math.round(pct * 10) / 10));
      frame.style.setProperty("--cf-hero-split", current + "%");
      handle.setAttribute("aria-valuenow", String(Math.round(current)));
    }

    function updateFromX(clientX) {
      var rect = frame.getBoundingClientRect();
      if (!rect.width) return;
      setPct(((clientX - rect.left) / rect.width) * 100);
    }

    frame.addEventListener("pointerdown", function (e) {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      dragging = true;
      updateFromX(e.clientX);
      if (frame.setPointerCapture) {
        try { frame.setPointerCapture(e.pointerId); } catch (_) {}
      }
      e.preventDefault();
    });

    frame.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      updateFromX(e.clientX);
    });

    function stopDrag(e) {
      if (!dragging) return;
      dragging = false;
      if (frame.releasePointerCapture) {
        try { frame.releasePointerCapture(e.pointerId); } catch (_) {}
      }
    }

    frame.addEventListener("pointerup", stopDrag);
    frame.addEventListener("pointercancel", stopDrag);

    handle.addEventListener("keydown", function (e) {
      var step = e.shiftKey ? 10 : 4;
      if (e.key === "ArrowLeft" || e.key === "ArrowDown") { setPct(current - step); e.preventDefault(); }
      else if (e.key === "ArrowRight" || e.key === "ArrowUp") { setPct(current + step); e.preventDefault(); }
      else if (e.key === "Home") { setPct(0); e.preventDefault(); }
      else if (e.key === "End") { setPct(100); e.preventDefault(); }
    });
  }

  function findTopHeroSection() {
    return document.getElementById("cf-home-hero");
  }

  function mount() {
    if (document.getElementById("cf-hero-upgrade")) return;
    var heroSection = findTopHeroSection();
    if (!heroSection) return;
    var hero = buildHero();
    heroSection.appendChild(hero);
    wireSlider(hero);
  }

  function init() {
    mount();
    if (typeof MutationObserver !== "undefined" && document.body) {
      var pending = false;
      var mo = new MutationObserver(function () {
        if (document.getElementById("cf-hero-upgrade") || pending) return;
        pending = true;
        requestAnimationFrame(function () {
          pending = false;
          mount();
        });
      });
      mo.observe(document.body, { childList: true, subtree: true });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
