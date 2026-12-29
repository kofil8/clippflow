(function () {
  "use strict";

  var SERVICES = [
    { id: "01", slug: "clipping-path", title: "Clipping path", price: "From $0.39 per image", image: "/images/services-01.avif", filter: "grayscale(.35) brightness(.82) contrast(.9)", alt: "Product image for an illustrative clipping path preview" },
    { id: "02", slug: "background-removal", title: "Background removal", price: "From $0.39 per image", image: "/images/services-02.avif", filter: "brightness(.78) contrast(.88) saturate(.62)", alt: "Product image for an illustrative background removal preview" },
    { id: "03", slug: "image-masking", title: "Image masking", price: "From $0.99 per image", image: "/images/services-03.avif", filter: "grayscale(.3) brightness(.82) contrast(.88)", alt: "Portrait image for an illustrative masking preview" },
    { id: "04", slug: "shadow", title: "Shadow", price: "From $0.49 per image", image: "/images/services-04.avif", filter: "brightness(.8) contrast(.84) saturate(.7)", alt: "Product image for an illustrative shadow editing preview" },
    { id: "05", slug: "ghost-mannequin", title: "Ghost mannequin", price: "From $1.19 per image", image: "/images/services-6.avif", filter: "grayscale(.3) brightness(.8) contrast(.88)", alt: "Apparel image for an illustrative ghost mannequin preview" },
    { id: "06", slug: "photo-retouching", title: "Photo retouching", price: "From $0.99 per image", image: "/images/featuredpro-1.avif", filter: "brightness(.78) contrast(.88) saturate(.65)", alt: "Product image for an illustrative retouching preview" },
    { id: "07", slug: "color-change", title: "Color change", price: "From $0.79 per image", image: "/images/featuredpro-4.avif", filter: "hue-rotate(25deg) saturate(.75) brightness(.86)", alt: "Product image for an illustrative color change preview" },
    { id: "08", slug: "multi-clipping-path", title: "Multi-clipping path", price: "From $1.49 per image", image: "/images/featuredpro-5.avif", filter: "grayscale(.4) brightness(.8) contrast(.88)", alt: "Product image for an illustrative multi-clipping path preview" }
  ];

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (char) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char];
    });
  }

  function serviceLink(slug) {
    return window.CF_URL("/contact/?service=" + encodeURIComponent(slug));
  }

  function buildGallery() {
    var section = document.createElement("section");
    var headingTag = document.body.classList.contains("cf-services-page") ? "h1" : "h2";
    var index = SERVICES.map(function (service, i) {
      return '<li><button type="button" class="cf-sg-index-btn' + (i === 0 ? " is-active" : "") + '" data-service-target="' + service.slug + '"><span class="cf-sg-index-title">' + escapeHtml(service.title) + '</span></button></li>';
    }).join("");
    var cards = SERVICES.map(function (service, i) {
      return '<article class="cf-sg-card' + (i === 0 ? " is-active" : "") + '" id="service-' + service.slug + '" data-service-card="' + service.slug + '">' +
        '<div class="cf-ba-frame" style="--cf-split:50%;" data-ba-frame>' +
          '<img class="cf-ba-img cf-ba-img--before" src="' + window.CF_URL(service.image) + '" alt="Original — ' + escapeHtml(service.alt) + '" loading="lazy" style="filter:' + service.filter + '">' +
          '<div class="cf-ba-after-layer"><img class="cf-ba-img cf-ba-img--after" src="' + window.CF_URL(service.image) + '" alt="Illustrative edited-style preview — ' + escapeHtml(service.alt) + '" loading="lazy"></div>' +
          '<span class="cf-ba-pill cf-ba-pill--before" aria-hidden="true">Original</span><span class="cf-ba-pill cf-ba-pill--after" aria-hidden="true">Preview</span>' +
          '<div class="cf-ba-divider" aria-hidden="true"></div>' +
          '<button type="button" class="cf-ba-handle" role="slider" aria-label="Compare the original with an illustrative preview for ' + escapeHtml(service.title) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50" data-ba-handle>' +
            '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6" transform="translate(-4, 0)"></path><path d="M9 18l6-6-6-6" transform="translate(4, 0)"></path></svg>' +
          '</button>' +
        '</div>' +
        '<div class="cf-sg-footer"><div class="cf-sg-meta"><h3 class="cf-sg-title">' + escapeHtml(service.title) + '</h3><p class="cf-sg-price">' + escapeHtml(service.price) + '</p></div>' +
          '<a class="cf-sg-cta" href="' + serviceLink(service.slug) + '"><span>Request this service</span><span aria-hidden="true">→</span></a>' +
        '</div></article>';
    }).join("");

    section.id = "cf-services-gallery";
    section.setAttribute("aria-label", "Photo editing services");
    section.innerHTML = '<div class="cf-sg-container"><aside class="cf-sg-sidebar"><div class="cf-sg-eyebrow"><span class="cf-sg-eyebrow-dot" aria-hidden="true"></span><span>Services</span></div>' +
      '<' + headingTag + ' class="cf-sg-heading">Photo Editing <span class="cf-sg-accent">Services.</span></' + headingTag + '>' +
      '<p class="cf-sg-desc">Explore our editing services using illustrative visual previews. These examples are not actual client before-and-after results.</p>' +
      '<nav aria-label="Photo editing services"><ul class="cf-sg-index">' + index + '</ul></nav></aside><div class="cf-sg-cards">' + cards + '</div></div>';
    return section;
  }

  function wireSlider(frame) {
    var handle = frame.querySelector("[data-ba-handle]");
    if (!handle) return;
    var value = 50;
    var dragging = false;

    function setValue(next) {
      value = Math.max(0, Math.min(100, Math.round(next)));
      frame.style.setProperty("--cf-split", value + "%");
      handle.setAttribute("aria-valuenow", String(value));
    }

    function updateFromX(clientX) {
      var rect = frame.getBoundingClientRect();
      if (rect.width) setValue(((clientX - rect.left) / rect.width) * 100);
    }

    frame.addEventListener("pointerdown", function (event) {
      if (event.button !== 0 && event.pointerType === "mouse") return;
      dragging = true;
      updateFromX(event.clientX);
      if (frame.setPointerCapture) frame.setPointerCapture(event.pointerId);
      event.preventDefault();
    });
    frame.addEventListener("pointermove", function (event) {
      if (dragging) updateFromX(event.clientX);
    });
    function stop(event) {
      if (!dragging) return;
      dragging = false;
      if (frame.releasePointerCapture && frame.hasPointerCapture(event.pointerId)) frame.releasePointerCapture(event.pointerId);
    }
    frame.addEventListener("pointerup", stop);
    frame.addEventListener("pointercancel", stop);
    handle.addEventListener("keydown", function (event) {
      var step = event.shiftKey ? 10 : 4;
      if (event.key === "ArrowLeft" || event.key === "ArrowDown") { setValue(value - step); event.preventDefault(); }
      else if (event.key === "ArrowRight" || event.key === "ArrowUp") { setValue(value + step); event.preventDefault(); }
      else if (event.key === "Home") { setValue(0); event.preventDefault(); }
      else if (event.key === "End") { setValue(100); event.preventDefault(); }
    });
  }

  function wireInteractions(section) {
    section.querySelectorAll("[data-ba-frame]").forEach(wireSlider);
    var buttons = Array.prototype.slice.call(section.querySelectorAll("[data-service-target]"));
    var cards = Array.prototype.slice.call(section.querySelectorAll("[data-service-card]"));

    function activate(slug, scrollIndex) {
      buttons.forEach(function (button) {
        var active = button.getAttribute("data-service-target") === slug;
        button.classList.toggle("is-active", active);
        if (active && scrollIndex && window.innerWidth <= 991) {
          button.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
        }
      });
      cards.forEach(function (card) {
        card.classList.toggle("is-active", card.getAttribute("data-service-card") === slug);
      });
    }

    buttons.forEach(function (button) {
      button.addEventListener("click", function () {
        var slug = button.getAttribute("data-service-target");
        var target = section.querySelector('[data-service-card="' + slug + '"]');
        activate(slug, false);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    if (typeof IntersectionObserver !== "undefined") {
      var observer = new IntersectionObserver(function (entries) {
        var visible = entries.filter(function (entry) { return entry.isIntersecting; }).sort(function (a, b) { return b.intersectionRatio - a.intersectionRatio; });
        if (visible.length) activate(visible[0].target.getAttribute("data-service-card"), true);
      }, { rootMargin: "-20% 0px -45% 0px", threshold: [0.1, 0.3, 0.6] });
      cards.forEach(function (card) { observer.observe(card); });
    }
  }

  function mount() {
    var mountPoint = document.getElementById("cf-services-mount");
    if (!mountPoint || document.getElementById("cf-services-gallery")) return;
    var gallery = buildGallery();
    mountPoint.appendChild(gallery);
    wireInteractions(gallery);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
})();
