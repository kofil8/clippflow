/* ==========================================================================
   ClippFlow — Pricing, Projects & Blogs Page Renderers
   Mounts cleanly on pricing.html, projects.html, and blogs.html so none of
   them render Framer's duplicate 404/Projects fallback page.
   ========================================================================== */

(function () {
  "use strict";

  function isLocal() {
    var host = (window.location.hostname || "").toLowerCase();
    return window.location.protocol === "file:" || host === "localhost" || host === "127.0.0.1" || host === "";
  }

  function route(clean, file, query) {
    var q = query ? "?" + query : "";
    return (isLocal() ? "./" + file : clean) + q;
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

  var PROJECTS = [
    {
      title: "Scaling a Clothing Brand to Millions",
      tag: "Apparel & Ghost Mannequin",
      desc: "Crisp product cutouts, color matching, and ghost mannequin retouching that boosted catalog conversions.",
      img: "./images/featuredpro-1.avif",
      clean: "/projects/scaling-a-clothing-brand-to-millions",
      file: "projects/scaling-a-clothing-brand-to-millions.html"
    },
    {
      title: "Maximizing ROI for Software Company",
      tag: "Product & Retouching",
      desc: "Clean SaaS visual assets and cohesive team portrait retouching tailored for landing pages.",
      img: "./images/featuredpro-2.avif",
      clean: "/projects/maximizing-roi-for-software-company",
      file: "projects/maximizing-roi-for-software-company.html"
    },
    {
      title: "Building a Loyal Creator Community",
      tag: "Color Grading",
      desc: "Consistent portrait retouching and custom color profiles that unified the brand identity.",
      img: "./images/featuredpro-3.avif",
      clean: "/projects/building-a-loyal-creator-community",
      file: "projects/building-a-loyal-creator-community.html"
    },
    {
      title: "Transforming Local Business Digital Presence",
      tag: "Shadow & Cleanup",
      desc: "Natural shadow creation, lighting balance, and background cleanup that won more bookings.",
      img: "./images/featuredpro-4.avif",
      clean: "/projects/transforming-local-business-digital-presence",
      file: "projects/transforming-local-business-digital-presence.html"
    },
    {
      title: "Launching a Fitness App With Retouched Visuals",
      tag: "Campaign Retouching",
      desc: "Editorial lifestyle photo retouching delivered on tight deadlines for a global app launch.",
      img: "./images/featuredpro-5.avif",
      clean: "/projects/launching-a-fitness-app-through-short-videos",
      file: "projects/launching-a-fitness-app-through-short-videos.html"
    }
  ];

  var BLOGS = [
    { title: "5 Ways to Scale Brands", tag: "Growth", img: "./images/insights-1.avif", slug: "5-ways-to-scale-brands" },
    { title: "How to Master Color Grading", tag: "Color", img: "./images/insights-2.avif", slug: "how-to-create-viral-content" },
    { title: "Mastering Product Photo Cutouts", tag: "Clipping Path", img: "./images/insights-3.avif", slug: "master-the-3-second-hook" },
    { title: "Retouching Tricks That Elevate Every Photo", tag: "Retouching", img: "./images/insights-4.avif", slug: "editing-tricks-that-make-videos-viral" },
    { title: "Secrets to Clean Portrait Retouching", tag: "Portraits", img: "./images/insights-5.avif", slug: "keep-viewers-hooked-longer" },
    { title: "Build a Repeatable Photo Editing Workflow", tag: "Workflow", img: "./images/insights-6.avif", slug: "build-a-sustainable-content-creation-engine" },
    { title: "Scale Your Catalog Without Extra Headcount", tag: "E-Commerce", img: "./images/insights-7.avif", slug: "grow-your-brand-without-growing-your-workload" },
    { title: "Restore Old Photos Like a Pro", tag: "Restoration", img: "./images/insights-8.avif", slug: "stop-scrolling-and-start-scaling-now" },
    { title: "Turn Casual Browsers Into Buyers", tag: "Conversion", img: "./images/insights-9.avif", slug: "turn-casual-viewers-into-loyal-buyers" },
    { title: "Why HDR Editing Wins Real Estate", tag: "HDR Editing", img: "./images/insights-10.avif", slug: "why-short-form-content-rules-social-media" }
  ];

  var CHECK_ICON = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>';

  function renderPricing() {
    var rows = SERVICES_PRICING.map(function (s) {
      return (
        '<div class="cf-pr-row">' +
          '<span class="cf-pr-row-title">' + s.title + '</span>' +
          '<span class="cf-pr-row-price">' + s.price + '</span>' +
          '<a class="cf-pr-row-link" href="' + route("/contact", "contact.html", "service=" + s.slug) + '">Order now &rarr;</a>' +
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
        '<div class="cf-pr-grid">' +
          '<div class="cf-pr-card">' +
            '<div class="cf-pr-top"><h2 class="cf-pr-name">Starter</h2></div>' +
            '<p class="cf-pr-price">$0.39 <small>/ image</small></p>' +
            '<p class="cf-pr-desc">Pay-as-you-go clipping path and background removal for small batches.</p>' +
            '<ul class="cf-pr-features">' +
              '<li>' + CHECK_ICON + '<span>Clipping path &amp; cutouts</span></li>' +
              '<li>' + CHECK_ICON + '<span>24–48h standard delivery</span></li>' +
              '<li>' + CHECK_ICON + '<span>PNG, JPG, or PSD output</span></li>' +
            '</ul>' +
            '<a class="cf-pr-btn" href="' + route("/contact", "contact.html", "offer=2-free-edits") + '">Get 2 Free Edits</a>' +
          '</div>' +
          '<div class="cf-pr-card cf-pr-card--featured">' +
            '<div class="cf-pr-top"><h2 class="cf-pr-name">Growth</h2><span class="cf-pr-badge">Popular</span></div>' +
            '<p class="cf-pr-price">$199 <small>/ month</small></p>' +
            '<p class="cf-pr-desc">Best for active e-commerce brands needing consistent weekly editing.</p>' +
            '<ul class="cf-pr-features">' +
              '<li>' + CHECK_ICON + '<span>Up to 250 mixed edits</span></li>' +
              '<li>' + CHECK_ICON + '<span>Shadow, masking &amp; color match</span></li>' +
              '<li>' + CHECK_ICON + '<span>Priority 12–24h turnaround</span></li>' +
              '<li>' + CHECK_ICON + '<span>Dedicated senior retoucher</span></li>' +
            '</ul>' +
            '<a class="cf-pr-btn cf-pr-btn--primary" href="' + route("/contact", "contact.html", "offer=2-free-edits") + '">Start Free Trial &rarr;</a>' +
          '</div>' +
          '<div class="cf-pr-card">' +
            '<div class="cf-pr-top"><h2 class="cf-pr-name">Enterprise</h2></div>' +
            '<p class="cf-pr-price">Custom</p>' +
            '<p class="cf-pr-desc">High-volume pipelines for agencies, marketplaces, and studios.</p>' +
            '<ul class="cf-pr-features">' +
              '<li>' + CHECK_ICON + '<span>1,000+ images per month</span></li>' +
              '<li>' + CHECK_ICON + '<span>Express 6h delivery option</span></li>' +
              '<li>' + CHECK_ICON + '<span>NDA &amp; custom QC checklist</span></li>' +
            '</ul>' +
            '<a class="cf-pr-btn" href="' + route("/contact", "contact.html") + '">Request Custom Quote</a>' +
          '</div>' +
        '</div>' +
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
        '<a class="cf-lp-card" href="' + route(p.clean, p.file) + '">' +
          '<div class="cf-lp-media"><img src="' + p.img + '" alt="' + p.title + '" loading="lazy"></div>' +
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
        '<a class="cf-lp-card" href="' + route("/blogs/" + b.slug, "blogs/" + b.slug + ".html") + '">' +
          '<div class="cf-lp-media"><img src="' + b.img + '" alt="' + b.title + '" loading="lazy"></div>' +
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
    var path = window.location.pathname.replace(/\\/g, "/").toLowerCase();
    var html = "";
    if (path.indexOf("pricing") !== -1) {
      html = renderPricing();
    } else if (path.indexOf("projects") !== -1 && path.indexOf("/projects/") === -1) {
      html = renderProjects();
    } else if (path.indexOf("blogs") !== -1 && path.indexOf("/blogs/") === -1) {
      html = renderBlogs();
    } else {
      return;
    }

    document.body.classList.add("cf-listing-page");
    var sec = document.createElement("section");
    sec.id = "cf-listing-section";
    sec.innerHTML = html;
    document.body.appendChild(sec);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
