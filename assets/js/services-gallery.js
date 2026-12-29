/* ==========================================================================
   ClippFlow — Vertical Interactive Services Gallery (8 Services)
   Mounts INSIDE [data-framer-name="Services Section"] on index.html and
   dynamically shifts ONLY the absolute-positioned sections BELOW Services
   on desktop, so Hero, About, Core Value, and all other sections stay intact!
   ========================================================================== */

(function () {
  "use strict";

  var SERVICES_GALLERY_CONFIG = [
    {
      id: "01",
      slug: "clipping-path",
      title: "Clipping path",
      price: "From $0.39 per image",
      shortPrice: "$0.39",
      beforeImage: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80",
      afterImage: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80",
      beforeFilter: "grayscale(0.4) brightness(0.84) contrast(0.86) saturate(0.6)",
      alt: "Sneaker product photo showing clipping path before and after"
    },
    {
      id: "02",
      slug: "background-removal",
      title: "Background removal",
      price: "From $0.39 per image",
      shortPrice: "$0.39",
      beforeImage: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80",
      afterImage: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80",
      beforeFilter: "brightness(0.82) contrast(0.86) saturate(0.5) sepia(0.2)",
      alt: "Watch product photo showing background removal before and after"
    },
    {
      id: "03",
      slug: "image-masking",
      title: "Image masking",
      price: "From $0.99 per image",
      shortPrice: "$0.99",
      beforeImage: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=1200&q=80",
      afterImage: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=1200&q=80",
      beforeFilter: "brightness(0.84) contrast(0.84) saturate(0.58)",
      alt: "Fine hair portrait showing image masking before and after"
    },
    {
      id: "04",
      slug: "shadow",
      title: "Shadow",
      price: "From $0.49 per image",
      shortPrice: "$0.49",
      beforeImage: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?auto=format&fit=crop&w=1200&q=80",
      afterImage: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?auto=format&fit=crop&w=1200&q=80",
      beforeFilter: "brightness(1.08) contrast(0.8) saturate(0.65)",
      alt: "Cosmetic bottle showing natural shadow editing before and after"
    },
    {
      id: "05",
      slug: "ghost-mannequin",
      title: "Ghost mannequin",
      price: "From $1.19 per image",
      shortPrice: "$1.19",
      beforeImage: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80",
      afterImage: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80",
      beforeFilter: "brightness(0.86) contrast(0.85) saturate(0.52)",
      alt: "Apparel photo showing ghost mannequin before and after"
    },
    {
      id: "06",
      slug: "photo-retouching",
      title: "Photo retouching",
      price: "From $0.99 per image",
      shortPrice: "$0.99",
      beforeImage: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=1200&q=80",
      afterImage: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=1200&q=80",
      beforeFilter: "brightness(0.84) contrast(0.82) saturate(0.65) sepia(0.16)",
      alt: "Editorial portrait showing photo retouching before and after"
    },
    {
      id: "07",
      slug: "color-change",
      title: "Color change",
      price: "From $0.79 per image",
      shortPrice: "$0.79",
      beforeImage: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1200&q=80",
      afterImage: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1200&q=80",
      beforeFilter: "hue-rotate(135deg) saturate(0.85) brightness(0.92)",
      alt: "Leather handbag showing color change before and after"
    },
    {
      id: "08",
      slug: "multi-clipping-path",
      title: "Multi-clipping path",
      price: "From $1.49 per image",
      shortPrice: "$1.49",
      beforeImage: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1200&q=80",
      afterImage: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1200&q=80",
      beforeFilter: "grayscale(0.55) brightness(0.85) contrast(0.86)",
      alt: "Multi-layer product photo showing multi-clipping path before and after"
    }
  ];

  window.SERVICES_GALLERY_CONFIG = SERVICES_GALLERY_CONFIG;

  function resolveContactUrl(slug) {
    var host = (window.location.hostname || "").toLowerCase();
    var isLocal = window.location.protocol === "file:" || host === "localhost" || host === "127.0.0.1" || host === "";
    var base = isLocal ? "./contact.html" : "/contact";
    return base + "?service=" + encodeURIComponent(slug);
  }

  function clamp(val, min, max) {
    return Math.min(max, Math.max(min, val));
  }

  function buildGallerySection() {
    var section = document.createElement("div");
    section.id = "cf-services-gallery";
    section.setAttribute("role", "region");
    section.setAttribute("aria-label", "Photo editing services");

    var indexItemsHtml = SERVICES_GALLERY_CONFIG.map(function (svc, idx) {
      var activeClass = idx === 0 ? " is-active" : "";
      return (
        '<li>' +
          '<button type="button" class="cf-sg-index-btn' + activeClass + '" data-service-target="' + svc.slug + '">' +
            '<span class="cf-sg-index-title">' + svc.title + '</span>' +
          '</button>' +
        '</li>'
      );
    }).join("");

    var cardsHtml = SERVICES_GALLERY_CONFIG.map(function (svc, idx) {
      var activeClass = idx === 0 ? " is-active" : "";
      var beforeStyle = svc.beforeFilter ? ' style="filter:' + svc.beforeFilter + ';"' : "";
      return (
        '<article class="cf-sg-card' + activeClass + '" id="service-' + svc.slug + '" data-service-card="' + svc.slug + '">' +
          '<div class="cf-ba-frame" style="--cf-split:50%;" data-ba-frame>' +
            '<img class="cf-ba-img cf-ba-img--before" src="' + svc.beforeImage + '" alt="Before — ' + svc.alt + '" loading="lazy"' + beforeStyle + '>' +
            '<div class="cf-ba-after-layer">' +
              '<img class="cf-ba-img cf-ba-img--after" src="' + svc.afterImage + '" alt="After — ' + svc.alt + '" loading="lazy">' +
            '</div>' +
            '<span class="cf-ba-pill cf-ba-pill--before" aria-hidden="true">Before</span>' +
            '<span class="cf-ba-pill cf-ba-pill--after" aria-hidden="true">After</span>' +
            '<div class="cf-ba-divider" aria-hidden="true"></div>' +
            '<button type="button" class="cf-ba-handle" role="slider" aria-label="Compare before and after for ' + svc.title + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50" data-ba-handle>' +
              '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
                '<path d="M15 18l-6-6 6-6" transform="translate(-4, 0)"></path>' +
                '<path d="M9 18l6-6-6-6" transform="translate(4, 0)"></path>' +
              '</svg>' +
            '</button>' +
          '</div>' +
          '<div class="cf-sg-footer">' +
            '<div class="cf-sg-meta">' +
              '<h3 class="cf-sg-title">' + svc.title + '</h3>' +
              '<p class="cf-sg-price">' + svc.price + '</p>' +
            '</div>' +
            '<a class="cf-sg-cta" href="' + resolveContactUrl(svc.slug) + '">' +
              '<span>Order now</span>' +
              '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
                '<line x1="5" y1="12" x2="19" y2="12"></line>' +
                '<polyline points="12 5 19 12 12 19"></polyline>' +
              '</svg>' +
            '</a>' +
          '</div>' +
        '</article>'
      );
    }).join("");

    section.innerHTML =
      '<div class="cf-sg-container">' +
        '<aside class="cf-sg-sidebar">' +
          '<div class="cf-sg-eyebrow">' +
            '<span class="cf-sg-eyebrow-dot" aria-hidden="true"></span>' +
            '<span>Services</span>' +
          '</div>' +
          '<h2 class="cf-sg-heading">Smart Services <span class="cf-sg-accent">Built To Scale.</span></h2>' +
          '<p class="cf-sg-desc">From crisp clipping paths to editorial retouching, drag any slider below to inspect pixel-level quality before you order.</p>' +
          '<nav aria-label="Services index">' +
            '<ul class="cf-sg-index">' + indexItemsHtml + '</ul>' +
          '</nav>' +
        '</aside>' +
        '<div class="cf-sg-cards">' + cardsHtml + '</div>' +
      '</div>';

    return section;
  }

  function initSlider(frame) {
    var handle = frame.querySelector("[data-ba-handle]");
    if (!handle) return;

    var currentPercent = 50;
    var dragging = false;

    function setPercent(pct) {
      currentPercent = clamp(Math.round(pct * 10) / 10, 0, 100);
      frame.style.setProperty("--cf-split", currentPercent + "%");
      handle.setAttribute("aria-valuenow", String(Math.round(currentPercent)));
    }

    function updateFromClientX(clientX) {
      var rect = frame.getBoundingClientRect();
      if (!rect.width) return;
      var pct = ((clientX - rect.left) / rect.width) * 100;
      setPercent(pct);
    }

    frame.addEventListener("pointerdown", function (e) {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      dragging = true;
      updateFromClientX(e.clientX);
      if (frame.setPointerCapture) {
        try { frame.setPointerCapture(e.pointerId); } catch (_) {}
      }
      e.preventDefault();
    });

    frame.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      updateFromClientX(e.clientX);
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
      if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
        setPercent(currentPercent - step);
        e.preventDefault();
      } else if (e.key === "ArrowRight" || e.key === "ArrowUp") {
        setPercent(currentPercent + step);
        e.preventDefault();
      } else if (e.key === "Home") {
        setPercent(0);
        e.preventDefault();
      } else if (e.key === "End") {
        setPercent(100);
        e.preventDefault();
      }
    });
  }

  function wireInteractions(section) {
    section.querySelectorAll("[data-ba-frame]").forEach(initSlider);

    var indexButtons = Array.prototype.slice.call(section.querySelectorAll("[data-service-target]"));
    var cards = Array.prototype.slice.call(section.querySelectorAll("[data-service-card]"));

    function setActive(slug, scrollNav) {
      indexButtons.forEach(function (btn) {
        var active = btn.getAttribute("data-service-target") === slug;
        btn.classList.toggle("is-active", active);
        if (active && scrollNav && window.innerWidth <= 991) {
          btn.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
        }
      });
      cards.forEach(function (card) {
        card.classList.toggle("is-active", card.getAttribute("data-service-card") === slug);
      });
    }

    indexButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var slug = btn.getAttribute("data-service-target");
        var target = section.querySelector('[data-service-card="' + slug + '"]');
        if (target) {
          setActive(slug, false);
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });

    if (typeof IntersectionObserver !== "undefined" && cards.length) {
      var visibleMap = {};
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          var slug = entry.target.getAttribute("data-service-card");
          visibleMap[slug] = entry.isIntersecting ? entry.intersectionRatio : 0;
        });
        var bestSlug = null;
        var bestRatio = 0;
        cards.forEach(function (card) {
          var slug = card.getAttribute("data-service-card");
          var ratio = visibleMap[slug] || 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestSlug = slug;
          }
        });
        if (bestSlug) setActive(bestSlug, true);
      }, {
        rootMargin: "-20% 0px -45% 0px",
        threshold: [0.05, 0.2, 0.4, 0.65, 0.9]
      });

      cards.forEach(function (card) {
        io.observe(card);
      });
    }
  }

  /**
   * On Framer desktop (>=1440px), sections are positioned absolutely by `top`.
   * Keep Services Section at its exact `top` (2734px) and shift ONLY the
   * sections whose original `top` is BELOW Services down by the extra height
   * so nothing above or below ever overlaps!
   */
  var ORIGINAL_TOPS = new WeakMap();
  var ORIGINAL_PARENT_H = new WeakMap();

  function adjustAbsoluteSiblings(anchor, gallery) {
    if (!anchor || !anchor.parentElement) return;
    var parent = anchor.parentElement;
    var anchorStyle = window.getComputedStyle(anchor);

    // Only shift when Framer is using desktop absolute positioning
    if (anchorStyle.position !== "absolute") {
      // Reset any prior shifts when switching to tablet/mobile flow
      Array.prototype.slice.call(parent.children).forEach(function (child) {
        if (ORIGINAL_TOPS.has(child)) {
          child.style.top = "";
        }
      });
      if (ORIGINAL_PARENT_H.has(parent)) {
        parent.style.height = "";
      }
      return;
    }

    var anchorTop = parseFloat(anchorStyle.top) || 0;
    var galleryBottom = anchorTop + gallery.offsetHeight;
    var ORIGINAL_SERVICES_END = 4648; // top of next section in Framer desktop layout
    var delta = Math.max(0, galleryBottom + 120 - ORIGINAL_SERVICES_END);

    if (!ORIGINAL_PARENT_H.has(parent)) {
      ORIGINAL_PARENT_H.set(parent, parseFloat(window.getComputedStyle(parent).height) || parent.scrollHeight);
    }

    Array.prototype.slice.call(parent.children).forEach(function (child) {
      if (child === anchor) return;
      var cs = window.getComputedStyle(child);
      if (cs.position !== "absolute") return;
      if (!ORIGINAL_TOPS.has(child)) {
        ORIGINAL_TOPS.set(child, parseFloat(cs.top) || 0);
      }
      var origTop = ORIGINAL_TOPS.get(child);
      if (origTop >= anchorTop + 500) {
        child.style.top = (origTop + delta) + "px";
      }
    });

    parent.style.height = (ORIGINAL_PARENT_H.get(parent) + delta) + "px";
  }

  function mountGallery() {
    if (document.getElementById("cf-services-gallery")) return;

    var gallery = buildGallerySection();

    // On services.html: mount directly on document.body (outside broken Framer 404 #main)
    if (document.body.classList.contains("cf-services-page")) {
      document.body.appendChild(gallery);
      wireInteractions(gallery);
      return;
    }

    // On index.html: mount INSIDE [data-framer-name="Services Section"] so Hero, About, Core Value stay untouched!
    var anchor = document.querySelector('[data-framer-name="Services Section"]');
    if (anchor) {
      anchor.appendChild(gallery);
      wireInteractions(gallery);
      requestAnimationFrame(function () { adjustAbsoluteSiblings(anchor, gallery); });
      setTimeout(function () { adjustAbsoluteSiblings(anchor, gallery); }, 400);
      setTimeout(function () { adjustAbsoluteSiblings(anchor, gallery); }, 1200);
      window.addEventListener("resize", function () { adjustAbsoluteSiblings(anchor, gallery); });
      return;
    }
  }

  function init() {
    var path = window.location.pathname.replace(/\\/g, "/").toLowerCase();
    if (path.indexOf("/services") !== -1) {
      document.body.classList.add("cf-services-page");
    }
    mountGallery();
    if (typeof MutationObserver !== "undefined" && document.body) {
      var pending = false;
      var mo = new MutationObserver(function () {
        if (document.getElementById("cf-services-gallery") || pending) return;
        pending = true;
        requestAnimationFrame(function () {
          pending = false;
          mountGallery();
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
