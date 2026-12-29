/* ClippFlow pricing, projects, and editing-guide listings. */

(function () {
  "use strict";

  function route(path, query) {
    var q = query ? "?" + query : "";
    return window.CF_URL(path + q);
  }

  var SERVICES_PRICING = [
    { slug: "clipping-path", title: "Clipping path", price: "From $0.39 per image" },
    { slug: "background-removal", title: "Background removal", price: "From $0.39 per image" },
    { slug: "image-masking", title: "Image masking", price: "From $0.99 per image" },
    { slug: "shadow", title: "Shadow", price: "From $0.49 per image" },
    { slug: "ghost-mannequin", title: "Ghost mannequin", price: "From $1.19 per image" },
    { slug: "photo-retouching", title: "Photo retouching", price: "From $0.99 per image" },
    { slug: "color-change", title: "Color change", price: "From $0.79 per image" },
    { slug: "multi-clipping-path", title: "Multi-clipping path", price: "From $1.49 per image" }
  ];

  var PROJECTS = window.CF_CONTENT.projects.map(function (project) {
    return {
      title: project.title,
      tag: project.category,
      desc: project.summary,
      img: project.image,
      clean: "/projects/" + project.slug + "/"
    };
  });

  var BLOGS = window.CF_CONTENT.articles.map(function (article) {
    return {
      title: article.title,
      tag: article.category,
      img: article.image,
      slug: article.slug
    };
  });

  var CHECK_ICON = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>';

  function renderPlanCards() {
    return (
      '<div class="cf-pr-grid">' +
        '<div class="cf-pr-card" data-cf-reveal>' +
          '<div class="cf-pr-top"><h2 class="cf-pr-name">Starter</h2></div>' +
          '<p class="cf-pr-price">$0.39 <small>/ image</small></p>' +
          '<p class="cf-pr-desc">Pay-as-you-go clipping path and background removal for small batches.</p>' +
          '<ul class="cf-pr-features">' +
            '<li>' + CHECK_ICON + '<span>Clipping path &amp; cutouts</span></li>' +
            '<li>' + CHECK_ICON + '<span>24–48h standard delivery</span></li>' +
            '<li>' + CHECK_ICON + '<span>PNG, JPG, or PSD output</span></li>' +
          '</ul>' +
          '<a class="cf-pr-btn" href="' + route("/contact/", "offer=2-free-edits") + '">Request a Sample</a>' +
        '</div>' +
        '<div class="cf-pr-card cf-pr-card--featured" data-cf-reveal>' +
          '<div class="cf-pr-top"><h2 class="cf-pr-name">Growth</h2><span class="cf-pr-badge">Popular</span></div>' +
          '<p class="cf-pr-price">$199 <small>/ month</small></p>' +
          '<p class="cf-pr-desc">Best for active e-commerce brands needing consistent weekly editing.</p>' +
          '<ul class="cf-pr-features">' +
            '<li>' + CHECK_ICON + '<span>Up to 250 mixed edits</span></li>' +
            '<li>' + CHECK_ICON + '<span>Shadow, masking &amp; color match</span></li>' +
            '<li>' + CHECK_ICON + '<span>Priority 12–24h turnaround</span></li>' +
            '<li>' + CHECK_ICON + '<span>Dedicated senior retoucher</span></li>' +
          '</ul>' +
          '<a class="cf-pr-btn cf-pr-btn--primary" href="' + route("/contact/", "offer=2-free-edits") + '">Explore Growth Plan</a>' +
        '</div>' +
        '<div class="cf-pr-card" data-cf-reveal>' +
          '<div class="cf-pr-top"><h2 class="cf-pr-name">Enterprise</h2></div>' +
          '<p class="cf-pr-price">Custom</p>' +
          '<p class="cf-pr-desc">High-volume pipelines for agencies, marketplaces, and studios.</p>' +
          '<ul class="cf-pr-features">' +
            '<li>' + CHECK_ICON + '<span>1,000+ images per month</span></li>' +
            '<li>' + CHECK_ICON + '<span>Express 6h delivery option</span></li>' +
            '<li>' + CHECK_ICON + '<span>NDA &amp; custom QC checklist</span></li>' +
          '</ul>' +
          '<a class="cf-pr-btn" href="' + route("/contact/") + '">Request Custom Quote</a>' +
        '</div>' +
      '</div>'
    );
  }

  window.CF_RENDER_HOME_PRICING = function () {
    return '<section class="cf-home-pricing" id="home-pricing" data-cf-reveal><div class="cf-home-pricing-inner">' +
      '<header class="cf-home-pricing-heading"><p class="cf-eyebrow">Transparent pricing</p><h2>Studio-quality edits, with a plan that fits.</h2><p>Start with a small batch or get a dependable monthly editing partner. Choose the level of support that works for your image volume.</p></header>' +
      renderPlanCards() +
      '<div class="cf-home-pricing-footer"><span>Need a different service mix or volume?</span><a class="cf-text-link" href="' + route("/pricing/") + '">See all service rates <span aria-hidden="true">→</span></a></div>' +
      '</div></section>';
  };

  function renderPricing() {
    var rows = SERVICES_PRICING.map(function (s) {
      return (
        '<div class="cf-pr-row">' +
          '<span class="cf-pr-row-title">' + s.title + '</span>' +
          '<span class="cf-pr-row-price">' + s.price + '</span>' +
          '<a class="cf-pr-row-link" href="' + route("/contact/", "service=" + s.slug) + '">Order now &rarr;</a>' +
        '</div>'
      );
    }).join("");

    return (
      '<div class="cf-lp-container">' +
        '<header class="cf-lp-header">' +
          '<div class="cf-lp-eyebrow"><span class="cf-lp-dot"></span><span>Pricing</span></div>' +
          '<h1 class="cf-lp-title">Simple Pricing. <span>Studio Quality.</span></h1>' +
          '<p class="cf-lp-sub">Transparent per-image rates and monthly plans for e-commerce brands, studios, and photographers. Start with 2 free test edits.</p>' +
        '</header>' +
        renderPlanCards() +
        '<div class="cf-pr-table-wrap">' +
          '<div class="cf-pr-table-head">Per-Image Service Rates (USD)</div>' +
          rows +
        '</div>' +
      '</div>'
    );
  }

  function renderProjects() {
    var cards = PROJECTS.map(function (p) {
      return (
        '<a class="cf-lp-card" href="' + route(p.clean) + '">' +
          '<div class="cf-lp-media"><img src="' + window.CF_URL(p.img) + '" alt="' + p.title + '" loading="lazy"></div>' +
          '<div class="cf-lp-body">' +
            '<span class="cf-lp-tag">' + p.tag + '</span>' +
            '<h2 class="cf-lp-card-title">' + p.title + '</h2>' +
            '<p class="cf-lp-card-desc">' + p.desc + '</p>' +
            '<span class="cf-lp-readmore">View Case Study &rarr;</span>' +
          '</div>' +
        '</a>'
      );
    }).join("");

    return (
      '<div class="cf-lp-container">' +
        '<header class="cf-lp-header">' +
          '<div class="cf-lp-eyebrow"><span class="cf-lp-dot"></span><span>Projects</span></div>' +
          '<h1 class="cf-lp-title">Selected <span>Case Studies.</span></h1>' +
          '<p class="cf-lp-sub">See how our photo retouching, cutouts, and color workflows help growing brands convert better across every channel.</p>' +
        '</header>' +
        '<div class="cf-lp-grid">' + cards + '</div>' +
      '</div>'
    );
  }

  function renderBlogs() {
    var cards = BLOGS.map(function (b) {
      return (
        '<a class="cf-lp-card" href="' + route("/blogs/" + b.slug + "/") + '">' +
          '<div class="cf-lp-media"><img src="' + window.CF_URL(b.img) + '" alt="' + b.title + '" loading="lazy"></div>' +
          '<div class="cf-lp-body">' +
            '<span class="cf-lp-tag">' + b.tag + '</span>' +
            '<h2 class="cf-lp-card-title">' + b.title + '</h2>' +
            '<span class="cf-lp-readmore">Read Article &rarr;</span>' +
          '</div>' +
        '</a>'
      );
    }).join("");

    return (
      '<div class="cf-lp-container">' +
        '<header class="cf-lp-header">' +
          '<div class="cf-lp-eyebrow"><span class="cf-lp-dot"></span><span>Blogs</span></div>' +
          '<h1 class="cf-lp-title">Editing <span>Insights &amp; Guides.</span></h1>' +
          '<p class="cf-lp-sub">Practical tips, workflows, and techniques from our senior photo retouching and color grading team.</p>' +
        '</header>' +
        '<div class="cf-lp-grid cf-lp-grid--blogs">' + cards + '</div>' +
      '</div>'
    );
  }

  function mount() {
    if (document.getElementById("cf-listing-section")) return;
    var pageRoute = document.body.getAttribute("data-cf-route");
    var path = window.location.protocol === "file:" && pageRoute
      ? pageRoute.toLowerCase()
      : window.location.pathname.replace(/\\/g, "/").toLowerCase().replace(/\/+$/, "") || "/";
    var html = "";
    if (path === "/pricing") {
      html = renderPricing();
    } else if (path === "/projects") {
      html = renderProjects();
    } else if (path === "/blogs") {
      html = renderBlogs();
    } else {
      return;
    }

    document.body.classList.add("cf-listing-page");
    var sec = document.createElement("section");
    sec.id = "cf-listing-section";
    sec.innerHTML = html;
    var main = document.getElementById("cf-main-content");
    if (main) main.appendChild(sec);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
