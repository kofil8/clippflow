(function () {
  "use strict";

  var ARTICLES = [
    {
      slug: "brand-photo-scaling",
      title: "5 Ways to Scale Your Brand with Better Product Photography",
      category: "E-commerce",
      image: "/images/insights-1.avif",
      excerpt: "Build a recognizable, conversion-ready product image library as your catalog grows.",
      intro: "Strong product photography gives customers a clearer view of what they are buying and gives a growing brand a consistent visual language. These five practical habits help you scale image production without letting quality drift.",
      sections: [
        ["Set a visual standard", "Document the background, crop, lighting, color, shadow, and file requirements for every product family. A concise reference guide makes new shoots and edits easier to repeat."],
        ["Batch similar work", "Group images by product type and editing need. Processing similar cutouts, color corrections, or retouches together reduces context switching and makes quality checks more consistent."],
        ["Create reusable image sets", "Plan a dependable mix of clean catalog views, detail crops, and lifestyle images. A clear shot list helps each product page answer the same core customer questions."],
        ["Keep a quality checklist", "Review edge detail, color accuracy, dust, alignment, and export settings before publishing. Catching small issues in a batch is faster than correcting them after a listing is live."],
        ["Measure what helps shoppers", "Use product-page feedback and sales data to learn which image types are useful. Apply those lessons to future shoots instead of adding extra images without a clear purpose."]
      ]
    },
    {
      slug: "repeatable-photo-editing-workflow",
      title: "How to Build a Repeatable Photo Editing Workflow",
      category: "Workflow",
      image: "/images/insights-2.avif",
      excerpt: "A simple handoff, editing, and review system keeps image quality reliable at any volume.",
      intro: "A reliable workflow turns a pile of source files into a consistent, usable catalog. The goal is not to add process for its own sake; it is to make the decisions, handoffs, and checks clear enough that work does not need to be repeated.",
      sections: [
        ["Start with complete instructions", "Include the intended use, crop, background, output format, color references, and any product-specific notes. Mark a representative image as the visual reference for the batch."],
        ["Organize files before editing", "Use predictable folder names and file naming rules. Keep original files separate from working files and final exports so the source remains easy to find."],
        ["Edit in focused passes", "Separate technical cleanup, cutouts, color work, and final export where practical. Each pass has a clear purpose, which makes both production and review more efficient."],
        ["Review against the reference", "Compare a sample from each product group with the approved style. Check edges at useful zoom levels, confirm color and dimensions, and make sure files open in the required format."],
        ["Record corrections for next time", "When feedback identifies a recurring issue, update the brief or checklist. This prevents the same correction from being repeated across future batches."]
      ]
    },
    {
      slug: "photo-retouching-techniques",
      title: "Photo Retouching Techniques That Keep Product Images Believable",
      category: "Retouching",
      image: "/images/insights-3.avif",
      excerpt: "Polish product photographs while preserving the details customers need to see.",
      intro: "Good retouching improves clarity without making a product look different from the item a customer receives. A restrained, repeatable approach protects both the image and the brand's credibility.",
      sections: [
        ["Remove distractions, not identity", "Clean dust, sensor marks, and temporary blemishes while preserving natural texture and distinctive product details. Avoid smoothing that removes useful surface information."],
        ["Work with the light already present", "Balance exposure and contrast to reveal the product's shape. Keep highlights and shadows plausible, especially on reflective, transparent, or textured materials."],
        ["Match color with a reference", "Use approved samples and a consistent viewing setup when adjusting color. Small shifts in white balance can make the same product appear inconsistent across a collection."],
        ["Inspect fine edges and surfaces", "Zoom in to review seams, hair, glass, and other difficult boundaries, then return to a normal viewing size to check that the image still feels natural."],
        ["Export for the real destination", "Choose dimensions, color profile, and file type to match the storefront or publication. Keep a high-quality master when future crops or alternate layouts may be needed."]
      ]
    },
    {
      slug: "scale-image-catalog",
      title: "How to Scale a Product Image Catalog Without Extra Headcount",
      category: "E-commerce",
      image: "/images/insights-4.avif",
      excerpt: "Plan the image pipeline around repeatable requirements, clear priorities, and reliable quality checks.",
      intro: "Catalog growth creates more than editing work: it adds file management, review, and coordination. A few operational choices can reduce the busywork while keeping every product image on-brand.",
      sections: [
        ["Triage by complexity", "Separate straightforward background cleanup from detailed masking, color changes, and compositing. Estimate effort by task type instead of treating every image as identical."],
        ["Standardize specifications", "Define aspect ratios, canvas sizes, backgrounds, naming, and delivery formats once. Share the same requirements with photographers, editors, and anyone uploading final assets."],
        ["Approve a representative sample", "Review a small sample before processing a large batch. Confirming the look early is less costly than applying the wrong treatment across an entire catalog."],
        ["Use a structured review queue", "Track each batch through received, editing, review, and delivered states. Clear ownership and feedback reduce duplicate work and make delays visible."],
        ["Choose support for the workload", "Keep core product decisions in-house and use specialist editing capacity for repeatable production work when needed. A defined brief and sample approval keep outside support aligned."]
      ]
    },
    {
      slug: "product-photo-color-grading",
      title: "A Practical Guide to Consistent Product Photo Color",
      category: "Color",
      image: "/images/insights-5.avif",
      excerpt: "Use references and a repeatable review process to keep product color dependable across a catalog.",
      intro: "Color consistency affects both the presentation of a collection and customers' expectations. A disciplined workflow helps images look cohesive while respecting the actual appearance of each product.",
      sections: [
        ["Begin with a trustworthy reference", "Use a color target or approved reference image when available. Confirm that the display and viewing conditions are suitable before making fine adjustments."],
        ["Correct the capture before styling", "Address white balance and exposure before applying a creative look. This makes later color decisions easier to compare across different shoot days."],
        ["Protect product-specific colors", "Avoid forcing every image toward the same hue. Preserve meaningful differences between materials, finishes, and product variants, and check important colors against physical samples when possible."],
        ["Apply a restrained shared finish", "A consistent background and tonal treatment can unify a collection without flattening its character. Keep the finish subtle enough that product details remain clear."],
        ["Check the export", "Review final files in the intended color space and on the target storefront. Confirm that compression or format conversion has not introduced visible shifts."]
      ]
    },
    {
      slug: "product-cutouts-clipping-path",
      title: "When to Use a Clipping Path for Product Photography",
      category: "Clipping path",
      image: "/images/insights-6.avif",
      excerpt: "Understand where precise paths work best and when masking is a better fit.",
      intro: "A clean cutout gives a product a flexible, consistent background. The best technique depends on the subject's edges, transparency, and intended use—not just the file format.",
      sections: [
        ["Use paths for defined edges", "Hard, clearly defined product boundaries are often well suited to clipping paths. Careful anchor placement preserves curves without adding rough or overly sharp corners."],
        ["Use masking for fine detail", "Hair, fur, translucent fabric, and soft edges usually need image masking to retain natural detail. A path alone can make these transitions look cut out."],
        ["Choose the right output", "Transparent PNG files are convenient for many storefronts, while layered PSD files can support later adjustments. Confirm the platform's requirements before work begins."],
        ["Inspect at multiple sizes", "Review the cutout both close up and at the final display size. Check for halos, missing edges, stray pixels, and shadows that no longer make sense."],
        ["Keep the product honest", "Remove the background without altering the shape, color, or included components of the item. The cutout should make the product easier to inspect, not misrepresent it."]
      ]
    },
    {
      slug: "natural-portrait-retouching",
      title: "How to Retouch Portraits While Keeping Skin Natural",
      category: "Portraits",
      image: "/images/insights-7.avif",
      excerpt: "Refine portraits with light-touch cleanup that preserves expression and real skin texture.",
      intro: "Natural portrait retouching is about removing temporary distractions while leaving the person recognizable. A light hand and a clear visual reference help a set of portraits feel polished without looking artificial.",
      sections: [
        ["Separate temporary from lasting details", "Clean temporary blemishes and stray distractions while preserving freckles, moles, and other features that contribute to a person's identity."],
        ["Keep skin texture visible", "Avoid broad, heavy smoothing. Make localized adjustments at an appropriate zoom and check the whole portrait often so texture and expression remain believable."],
        ["Balance tone with care", "Even small exposure and color adjustments can help a portrait feel cohesive. Preserve natural variation in skin tone and avoid pushing every image toward one preset."],
        ["Retouch hair and clothing selectively", "Tidy flyaways or lint when they distract, but retain natural shape and fabric detail. Keep edits consistent with the style and purpose of the portraits."],
        ["Use a reference across the set", "Compare neighboring portraits at the same display size. Consistent contrast, crop, and retouching intensity help a series feel like one collection."]
      ]
    },
    {
      slug: "photo-restoration-basics",
      title: "Photo Restoration Basics: A Careful Start for Damaged Images",
      category: "Restoration",
      image: "/images/insights-8.avif",
      excerpt: "Protect the source and restore damaged photographs in deliberate, reviewable stages.",
      intro: "Restoration works best when the original is preserved and every repair is made with care. The aim is to improve readability while respecting the photograph's history and avoiding details that cannot be supported by the source.",
      sections: [
        ["Protect the original scan", "Create a separate working copy and keep the highest-quality scan available. Avoid repeatedly saving over a compressed file, which can degrade delicate detail."],
        ["Correct the broad issues first", "Address rotation, tonal range, and color cast before repairing small scratches. A balanced base image makes local cleanup easier to judge."],
        ["Repair in small sections", "Work on tears, dust, and scratches with nearby visual information as a guide. Do not invent fine details where the original image contains no reliable evidence."],
        ["Preserve the character of the print", "A little grain and age may be part of the photograph's character. Avoid over-smoothing or making an old image look unnaturally modern unless that is explicitly requested."],
        ["Compare and deliver clearly", "Review the restored version beside the source and keep the edits reversible where possible. Deliver a high-quality master and a separate version sized for sharing or printing."]
      ]
    },
    {
      slug: "product-images-convert",
      title: "How Better Product Images Help Customers Make Confident Choices",
      category: "Conversion",
      image: "/images/insights-9.avif",
      excerpt: "Use accurate, useful product imagery to answer visual questions before checkout.",
      intro: "Customers cannot handle a product through a screen, so images need to do more than look polished. A thoughtful set of accurate views helps people understand scale, material, color, and important details.",
      sections: [
        ["Show the product clearly", "Lead with a clean image that makes the item easy to recognize. Keep the crop, angle, and background consistent enough that shoppers can compare products."],
        ["Add views that answer questions", "Use close-ups for texture and construction, alternate angles for shape, and lifestyle images for context. Each frame should add useful information rather than repeat the same view."],
        ["Keep color and scale credible", "Avoid edits that distort the product's color, dimensions, or included accessories. Honest imagery helps set expectations and supports a better buying decision."],
        ["Make the set feel cohesive", "Consistent crops, lighting, and background treatment help customers move through a collection without visual friction."],
        ["Review on the actual product page", "Check how images appear on mobile and desktop, including thumbnails and zoom. Confirm that critical detail remains visible after the platform crops or compresses files."]
      ]
    },
    {
      slug: "real-estate-hdr-editing",
      title: "A Balanced Approach to HDR Real Estate Photo Editing",
      category: "Real estate",
      image: "/images/insights-10.avif",
      excerpt: "Blend interior exposures for clear rooms, natural windows, and believable color.",
      intro: "Interior photography often needs a careful balance between bright windows and shaded rooms. HDR editing can help retain detail across the scene, but natural results depend on restraint and consistency.",
      sections: [
        ["Capture exposures with a purpose", "Use a stable camera position and a bracket that covers the room's important highlights and shadows. Clean source frames make the blend more reliable."],
        ["Align and blend carefully", "Correct small alignment differences before combining exposures. Use the frames to recover detail where needed rather than making every area equally bright."],
        ["Keep windows believable", "Retain exterior detail when it is present in the source, but avoid pasted-looking views or dramatic color shifts that misrepresent the scene."],
        ["Correct color and perspective", "Neutralize obvious color casts, keep vertical lines natural, and avoid stretching rooms beyond what the lens and space support."],
        ["Match the full property set", "Apply a consistent brightness, white balance, and contrast across rooms. Review the final sequence together so transitions between images feel natural."]
      ]
    }
  ];

  var PROJECTS = [
    {
      slug: "apparel-catalog-retouching",
      title: "Apparel Catalog Retouching",
      category: "Apparel",
      image: "/images/featuredpro-1.avif",
      summary: "A consistent image treatment for a growing apparel catalog.",
      challenge: "The apparel range needed product images that felt cohesive across garment types, colors, and collection updates.",
      approach: "We focused on clean garment edges, consistent framing, careful color matching, and a repeatable set of export requirements.",
      deliverables: ["Background cleanup and clipping paths", "Color consistency across product variants", "Organized web-ready image exports"]
    },
    {
      slug: "software-product-imagery",
      title: "Software Product Imagery",
      category: "Product imagery",
      image: "/images/featuredpro-2.avif",
      summary: "Polished product and team imagery for a software brand.",
      challenge: "The brand needed a practical set of product visuals and portraits that could work together across its website and campaign materials.",
      approach: "We prepared clean crops, balanced tonal treatment, and consistent portrait retouching while preserving authentic details.",
      deliverables: ["Product image cleanup", "Portrait retouching", "Consistent campaign-ready exports"]
    },
    {
      slug: "portrait-brand-consistency",
      title: "Portrait Brand Consistency",
      category: "Portraits",
      image: "/images/featuredpro-3.avif",
      summary: "A cohesive portrait treatment that keeps people looking like themselves.",
      challenge: "Portraits created at different times needed to sit together in a unified visual system without losing the character of each person.",
      approach: "We matched crop and tonal balance, removed temporary distractions, and kept natural skin texture and individual features intact.",
      deliverables: ["Consistent portrait crops", "Light-touch skin and clothing cleanup", "Reusable color reference"]
    },
    {
      slug: "local-business-photo-refresh",
      title: "Local Business Photo Refresh",
      category: "Small business",
      image: "/images/featuredpro-4.avif",
      summary: "A clearer, more consistent set of images for a local business.",
      challenge: "The business had useful photographs but the collection varied in lighting, background clutter, and overall presentation.",
      approach: "We prioritized natural tonal corrections, selective cleanup, and a consistent crop so the images could be reused across key business pages.",
      deliverables: ["Lighting and color balancing", "Background cleanup", "Consistent image sizing and delivery"]
    },
    {
      slug: "fitness-campaign-retouching",
      title: "Fitness Campaign Retouching",
      category: "Campaign photography",
      image: "/images/featuredpro-5.avif",
      summary: "A polished image set for a fitness campaign launch.",
      challenge: "The campaign needed a clear visual set from lifestyle photography, with consistent color and detail across different scenes.",
      approach: "We refined exposure and color, removed distracting temporary details, and prepared final crops for the campaign's planned placements.",
      deliverables: ["Lifestyle photo retouching", "Consistent color treatment", "Placement-ready exports"]
    }
  ];

  var LEGAL = {
    "/privacy-policy": {
      title: "Privacy Policy",
      description: "How ClippFlow collects, uses, and protects information shared through this website.",
      sections: [
        ["Information We Collect", "We collect the details you share with us, such as your name, email address and project information when you fill out a form or contact us."],
        ["How We Use Your Information", "We use your information to respond to your requests, deliver our services, improve our website and send updates you have asked for."],
        ["Cookies and Analytics", "We may use cookies and analytics tools to understand how visitors use our website. You can disable cookies in your browser settings at any time."],
        ["Sharing of Information", "We do not sell your personal information. We only share it with trusted partners who help us run our services, and only when needed."],
        ["Data Security", "We take reasonable steps to protect your information, but no online method of storage or transfer is completely secure."],
        ["Contact Us", "If you have any questions about this Privacy Policy, please contact us at hello@clippflow.com."]
      ]
    },
    "/terms-and-conditions": {
      title: "Terms & Conditions",
      description: "Terms for accessing the ClippFlow website and using its photo editing services.",
      sections: [
        ["Acceptance of Terms", "By accessing our website or using our services, you agree to follow these terms. If you do not agree, please do not use our services."],
        ["Use of Services", "You agree to use our services only for lawful purposes and to provide accurate information when working with us."],
        ["Intellectual Property", "All content on this website belongs to ClippFlow. Final project files are transferred to you after full payment is received."],
        ["Payments and Refunds", "Payment terms are shared before each project begins. Refunds are handled case by case based on the work already completed."],
        ["Limitation of Liability", "ClippFlow is not liable for any indirect or incidental damages that result from the use of our website or services."],
        ["Contact Us", "If you have any questions about these Terms, please contact us at hello@clippflow.com."]
      ]
    }
  };

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (char) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char];
    });
  }

  function cleanPath() {
    var pageRoute = document.body.getAttribute("data-cf-route");
    if (window.location.protocol === "file:" && pageRoute) return pageRoute.toLowerCase();
    var path = window.location.pathname.replace(/\\/g, "/").replace(/\/+$/, "").toLowerCase();
    return path || "/";
  }

  function setMeta(title, description, canonical) {
    document.title = title;
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", description);
    var canonicalLink = document.querySelector('link[rel="canonical"]');
    if (canonicalLink && window.location.protocol !== "file:") {
      var canonicalPath = canonical === "/" ? "/" : canonical.replace(/\/+$/, "") + "/";
      canonicalLink.setAttribute("href", window.location.origin + canonicalPath);
    }
  }

  function sectionMarkup(sections) {
    return sections.map(function (section) {
      return '<section class="cf-article-section"><h2>' + escapeHtml(section[0]) + '</h2><p>' + escapeHtml(section[1]) + '</p></section>';
    }).join("");
  }

  function renderArticle(article) {
    setMeta(article.title + " | ClippFlow", article.excerpt, "/blogs/" + article.slug);
    return '<article class="cf-editorial cf-editorial--detail">' +
      '<a class="cf-back-link" href="/blogs/">All editing guides</a>' +
      '<header class="cf-editorial-header"><p class="cf-eyebrow">' + escapeHtml(article.category) + '</p><h1>' + escapeHtml(article.title) + '</h1><p class="cf-editorial-lede">' + escapeHtml(article.intro) + '</p></header>' +
      '<img class="cf-editorial-cover" src="' + escapeHtml(window.CF_URL(article.image)) + '" alt="' + escapeHtml(article.title) + '" loading="eager">' +
      sectionMarkup(article.sections) +
      '<div class="cf-editorial-cta"><h2>Need a dependable editing workflow?</h2><p>Tell us about your images and the finish you need.</p><a class="cf-button cf-button--primary" href="/contact/">Talk to our team</a></div>' +
      '</article>';
  }

  function renderProject(project) {
    setMeta(project.title + " | ClippFlow Projects", project.summary, "/projects/" + project.slug);
    var deliverables = project.deliverables.map(function (item) { return "<li>" + escapeHtml(item) + "</li>"; }).join("");
    return '<article class="cf-editorial cf-editorial--detail">' +
      '<a class="cf-back-link" href="/projects/">All projects</a>' +
      '<header class="cf-editorial-header"><p class="cf-eyebrow">' + escapeHtml(project.category) + '</p><h1>' + escapeHtml(project.title) + '</h1><p class="cf-editorial-lede">' + escapeHtml(project.summary) + '</p></header>' +
      '<img class="cf-editorial-cover" src="' + escapeHtml(window.CF_URL(project.image)) + '" alt="' + escapeHtml(project.title) + '" loading="eager">' +
      '<section class="cf-article-section"><h2>The brief</h2><p>' + escapeHtml(project.challenge) + '</p></section>' +
      '<section class="cf-article-section"><h2>Editing approach</h2><p>' + escapeHtml(project.approach) + '</p></section>' +
      '<section class="cf-article-section"><h2>Deliverables</h2><ul>' + deliverables + '</ul></section>' +
      '<div class="cf-editorial-cta"><h2>Have a similar image project?</h2><p>Share your requirements and request a quote.</p><a class="cf-button cf-button--primary" href="/contact/">Discuss your project</a></div>' +
      '</article>';
  }

  function renderHome() {
    setMeta("ClippFlow | Professional Photo Editing & Retouching", "ClippFlow provides photo retouching, clipping paths, background removal, color matching, and catalog image editing.", "/");
    var pricing = typeof window.CF_RENDER_HOME_PRICING === "function" ? window.CF_RENDER_HOME_PRICING() : "";
    return '<section id="cf-home-hero" aria-label="Photo editing introduction"></section>' +
      '<section class="cf-home-proof" data-cf-reveal><div><strong>Photo-first</strong><span>Editing for product, portrait, and property imagery</span></div><div><strong>Consistent</strong><span>Clear references and repeatable quality checks</span></div><div><strong>Flexible</strong><span>Support for single samples and ongoing catalogs</span></div></section>' +
      '<section class="cf-home-section cf-home-intro" data-cf-reveal><div class="cf-home-copy"><p class="cf-eyebrow">A dependable editing partner</p><h2>Make every image feel like it belongs to your brand.</h2><p>From precise product cutouts to natural portrait retouching, ClippFlow helps businesses prepare clean, consistent images for the places customers see them.</p><a class="cf-text-link" href="/about/">Meet ClippFlow <span aria-hidden="true">→</span></a></div><div class="cf-home-image"><img src="' + window.CF_URL("/images/featuredpro-2.avif") + '" alt="Professionally prepared product imagery" loading="lazy"></div></section>' +
      '<section class="cf-home-services" data-cf-reveal><div id="cf-services-mount"></div></section>' +
      pricing +
      '<section class="cf-home-section cf-home-why" data-cf-reveal><div class="cf-section-heading"><p class="cf-eyebrow">Made for image-heavy teams</p><h2>Reliable quality, without the editing bottleneck.</h2></div><div class="cf-benefit-grid"><article><span>01</span><h3>Clear specifications</h3><p>Agree on a reference, output format, and image requirements before a batch begins.</p></article><article><span>02</span><h3>Careful detail work</h3><p>Edges, color, texture, and natural shadows receive the attention each image needs.</p></article><article><span>03</span><h3>Easy handoff</h3><p>Keep source files, instructions, and final exports organized for a smoother review.</p></article></div></section>' +
      '<section class="cf-home-section cf-home-faq" id="home-faq" data-cf-reveal><header class="cf-section-heading"><p class="cf-eyebrow">Good to know</p><h2>Questions before you get started?</h2></header><div class="cf-faq-list">' +
        '<details><summary>How do I request the two free test edits?</summary><p>Send your brief through the <a href="/contact/?offer=2-free-edits">contact form</a>. Sample image files are previewed locally and must be emailed separately.</p></details>' +
        '<details><summary>Which file formats can I send?</summary><p>Common formats include JPG, PNG, WebP, TIFF, PSD, and RAW. Some formats can only be listed—not previewed—in your browser; confirm required delivery formats with your brief.</p></details>' +
        '<details><summary>What turnaround should I expect?</summary><p>Standard delivery is listed as 24–48 hours. Faster options depend on the batch and must be confirmed before work begins.</p></details>' +
        '<details><summary>Are revisions included?</summary><p>Revision scope depends on the service and brief. Confirm the review and revision terms in your quote before the work starts.</p></details>' +
        '<details><summary>How are confidential files handled?</summary><p>NDA terms are available for enterprise orders. Agree on confidentiality and a file-transfer method before sending unreleased work; the contact form sends your project details, not image files.</p></details>' +
        '<details><summary>How should I send a large batch?</summary><p>Discuss the volume and delivery cadence by email, then use a file-transfer method agreed with the team. The contact page previews image files locally but does not attach them to your request.</p></details>' +
      '</div></section>' +
      '<section class="cf-home-cta" data-cf-reveal><p class="cf-eyebrow">Have images ready?</p><h2>Let’s plan your next image batch.</h2><p>Tell us what you are editing and how the final images need to look.</p><a class="cf-button cf-button--primary" href="/contact/">Discuss your project</a><a class="cf-home-cta-secondary" href="/pricing/">Compare all service rates</a></section>';
  }

  function renderAbout() {
    setMeta("About ClippFlow | Photo Editing Team", "Learn about ClippFlow, a photo editing partner for e-commerce brands, photographers, and creative teams.", "/about");
    return '<section class="cf-content-page"><header class="cf-page-heading"><p class="cf-eyebrow">About ClippFlow</p><h1>Photo editing that helps your work look its best.</h1><p>We help businesses and creative teams turn raw photographs into polished, consistent visual assets—without losing the details that make each image real.</p></header>' +
      '<div class="cf-about-grid"><article><h2>Our focus</h2><p>ClippFlow is built around image editing: clipping paths, background removal, masking, retouching, color correction, and production-ready exports.</p></article><article><h2>How we work</h2><p>We start with your intended use and visual reference, clarify the output requirements, then review the finished images against the agreed direction.</p></article><article><h2>Who we support</h2><p>Our services are suited to e-commerce teams, product photographers, agencies, and businesses that need a reliable image workflow.</p></article></div>' +
      '<div class="cf-about-team"><div><p class="cf-eyebrow">A thoughtful process</p><h2>Details matter at every stage.</h2><p>Good editing is careful work. We prioritize clear briefs, consistent treatment, practical file delivery, and honest communication about what has—and has not—been sent.</p><a class="cf-button cf-button--primary" href="/contact/">Talk with our team</a></div><img src="' + window.CF_URL("/images/weareteam-1.avif") + '" alt="ClippFlow creative team at work" loading="lazy"></div></section>';
  }

  function renderLegal(page, path) {
    setMeta(page.title + " | ClippFlow", page.description, path);
    return '<article class="cf-editorial cf-legal"><header class="cf-editorial-header"><p class="cf-eyebrow">ClippFlow</p><h1>' + escapeHtml(page.title) + '</h1></header>' + sectionMarkup(page.sections) + '</article>';
  }

  function render404() {
    setMeta("Page Not Found | ClippFlow", "The page you requested could not be found.", "/404.html");
    return '<section class="cf-content-page cf-not-found"><p class="cf-eyebrow">404</p><h1>This page is not here.</h1><p>The link may be outdated or the address may have changed.</p><a class="cf-button cf-button--primary" href="/">Back to home</a></section>';
  }

  function renderShell() {
    var path = cleanPath();
    var main = document.getElementById("cf-main-content");
    if (!main) return;

    if (path === "/") {
      document.body.classList.add("cf-home-page");
      main.innerHTML = renderHome();
    } else if (path === "/about") {
      main.innerHTML = renderAbout();
    } else if (path === "/services") {
      document.body.classList.add("cf-services-page");
      setMeta("Photo Editing Services | ClippFlow", "Explore ClippFlow photo editing services, including clipping paths, background removal, masking, retouching, and color correction.", "/services");
      main.innerHTML = '<div id="cf-services-mount"></div>';
    } else if (path === "/contact") {
      document.body.classList.add("cf-contact-page");
      setMeta("Contact ClippFlow | Request Photo Editing", "Contact ClippFlow to discuss your image editing requirements and request sample edits.", "/contact");
      main.innerHTML = '<div id="cf-contact-mount"></div>';
    } else if (path === "/pricing" || path === "/projects" || path === "/blogs") {
      setMeta(path === "/pricing" ? "Photo Editing Pricing | ClippFlow" : path === "/projects" ? "Photo Editing Projects | ClippFlow" : "Photo Editing Guides | ClippFlow", "Photo editing services and practical guidance from ClippFlow.", path);
      document.body.classList.add("cf-listing-page");
    } else if (LEGAL[path]) {
      main.innerHTML = renderLegal(LEGAL[path], path);
    } else if (path.indexOf("/blogs/") === 0) {
      var article = ARTICLES.filter(function (item) { return path === "/blogs/" + item.slug; })[0];
      main.innerHTML = article ? renderArticle(article) : render404();
    } else if (path.indexOf("/projects/") === 0) {
      var project = PROJECTS.filter(function (item) { return path === "/projects/" + item.slug; })[0];
      main.innerHTML = project ? renderProject(project) : render404();
    } else if (path === "/404.html") {
      main.innerHTML = render404();
    } else {
      main.innerHTML = render404();
    }
  }

  function renderFooter() {
    var app = document.getElementById("cf-app");
    if (!app || app.querySelector(".cf-footer")) return;
    var footer = document.createElement("footer");
    footer.className = "cf-footer";
    footer.innerHTML =
      '<div class="cf-footer-main">' +
        '<section class="cf-footer-brand" aria-labelledby="cf-footer-brand-title">' +
          '<a href="/" class="cf-footer-logo" aria-label="ClippFlow home">' +
            '<span class="cf-footer-logo-mark" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="4"></rect><circle cx="9" cy="9" r="2"></circle><path d="M21 15l-5-5L5 21"></path></svg></span>' +
            '<span id="cf-footer-brand-title">ClippFlow</span>' +
          '</a>' +
          '<p class="cf-footer-tagline">Studio-grade e-commerce photo editing, delivered in 24 hours. Built for Shopify, Amazon, and DTC brands.</p>' +
          '<nav class="cf-footer-social" aria-label="Social profiles">' +
            '<a href="https://www.linkedin.com/company/clippflow/" target="_blank" rel="noopener noreferrer" aria-label="ClippFlow on LinkedIn"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3.8A2.2 2.2 0 1 1 5 8.2a2.2 2.2 0 0 1 0-4.4ZM3.2 10h3.6v10.8H3.2zM9 10h3.4v1.5h.1a3.7 3.7 0 0 1 3.3-1.8c3.5 0 4.2 2.3 4.2 5.2v5.9h-3.6v-5.2c0-1.2 0-2.8-1.8-2.8s-2.1 1.3-2.1 2.7v5.3H9z"></path></svg></a>' +
            '<a href="https://www.instagram.com/clippflow/" target="_blank" rel="noopener noreferrer" aria-label="ClippFlow on Instagram"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"></rect><circle cx="12" cy="12" r="4"></circle><circle cx="17.5" cy="6.8" r="1" class="cf-footer-icon-fill"></circle></svg></a>' +
            '<a href="https://www.behance.net/clippflow" target="_blank" rel="noopener noreferrer" aria-label="ClippFlow portfolio on Behance"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h8a4 4 0 0 1 1.8 7.6A4.2 4.2 0 0 1 11 20H3zm3 2.5v3.7h4.2a1.9 1.9 0 0 0 0-3.7zm0 6.2v3.8h4.5a1.9 1.9 0 0 0 0-3.8zM15 7h6v2h-6zm3.1 3.4a4.9 4.9 0 0 1 5 5.2v.6h-7.3a2.4 2.4 0 0 0 2.4 2.1 2.7 2.7 0 0 0 2.3-1.2l2.2 1.1a5.3 5.3 0 0 1-4.7 2.4 5.1 5.1 0 0 1 .1-10.2zm-2.3 3.8h4.5a2.2 2.2 0 0 0-4.5 0z"></path></svg></a>' +
          '</nav>' +
          '<div class="cf-footer-trust" aria-label="Service assurances"><span><i aria-hidden="true"></i>NDA Protected</span><span><i aria-hidden="true"></i>24/7 Studio Support</span></div>' +
        '</section>' +
        '<nav class="cf-footer-column" aria-label="Photo editing services">' +
          '<h2>SERVICES</h2>' +
          '<a href="/services/#service-clipping-path">Clipping Path</a>' +
          '<a href="/services/#service-background-removal">Background Removal</a>' +
          '<a href="/services/#service-image-masking">Image Masking</a>' +
          '<a href="/services/#service-shadow">Shadow Creation</a>' +
          '<a href="/services/#service-ghost-mannequin">Ghost Mannequin</a>' +
          '<a href="/services/#service-photo-retouching">Photo Retouching</a>' +
          '<a href="/services/#service-color-change">Color Change</a>' +
          '<a href="/services/#service-multi-clipping-path">Multi-Clipping Path</a>' +
        '</nav>' +
        '<nav class="cf-footer-column" aria-label="Company and resources">' +
          '<h2>COMPANY</h2>' +
          '<a href="/about/">About Us</a>' +
          '<a href="/pricing/">Pricing</a>' +
          '<a href="/projects/">Projects</a>' +
          '<a href="/blogs/">Editing Guides</a>' +
          '<a href="/contact/?offer=2-free-edits">Free Trial (2 Edits)</a>' +
          '<a href="/contact/">Contact</a>' +
        '</nav>' +
        '<section class="cf-footer-contact" aria-labelledby="cf-footer-contact-title">' +
          '<h2 id="cf-footer-contact-title">GET IN TOUCH</h2>' +
          '<a class="cf-footer-email" href="mailto:hello@clippflow.com">hello@clippflow.com</a>' +
          '<p class="cf-footer-response">Typical response within 24 hours</p>' +
          '<form class="cf-footer-newsletter" data-cf-newsletter-form>' +
            '<label class="cf-visually-hidden" for="cf-footer-email-input">Your email address</label>' +
            '<input id="cf-footer-email-input" type="email" name="email" placeholder="Enter your email" autocomplete="email" required>' +
            '<button type="submit" aria-label="Submit email for studio updates"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 5l7 7-7 7"></path></svg></button>' +
          '</form>' +
          '<p class="cf-footer-newsletter-note">Editing tips &amp; studio updates. No spam.</p>' +
          '<p class="cf-footer-newsletter-status" data-cf-newsletter-status role="status" aria-live="polite"></p>' +
        '</section>' +
      '</div>' +
      '<div class="cf-footer-watermark" aria-hidden="true"><span>ClippFlow</span></div>' +
      '<div class="cf-footer-bottom">' +
        '<span class="cf-footer-copyright">© 2026 ClippFlow. All rights reserved.</span>' +
        '<nav class="cf-footer-legal" aria-label="Legal information">' +
          '<a href="/privacy-policy/">Privacy Policy</a><span aria-hidden="true">·</span>' +
          '<a href="/terms-and-conditions/">Terms &amp; Conditions</a><span aria-hidden="true">·</span>' +
          '<a href="/contact/?topic=nda-policy">NDA Policy</a>' +
        '</nav>' +
        '<div class="cf-footer-meta">' +
          '<div class="cf-footer-payments" aria-label="Accepted payment methods"><span>VISA</span><span>Mastercard</span><span>PayPal</span><span>Stripe</span></div>' +
          '<a class="cf-footer-top" href="#top">Back to top ↑</a>' +
        '</div>' +
      '</div>';
    app.appendChild(footer);

    var newsletter = footer.querySelector("[data-cf-newsletter-form]");
    if (newsletter) {
      newsletter.addEventListener("submit", function (event) {
        event.preventDefault();
        var status = footer.querySelector("[data-cf-newsletter-status]");
        if (status) status.textContent = "Newsletter sign-up is not connected yet. Email us for studio updates.";
        newsletter.reset();
      });
    }
  }

  function mount() {
    renderShell();
    renderFooter();
    initScrollReveals();
  }

  function initScrollReveals() {
    var items = Array.prototype.slice.call(document.querySelectorAll("[data-cf-reveal]"));
    if (!items.length) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      items.forEach(function (item) { item.classList.add("cf-revealed"); });
      return;
    }
    if (typeof IntersectionObserver === "undefined") {
      items.forEach(function (item) { item.classList.add("cf-revealed"); });
      return;
    }

    document.body.classList.add("cf-motion-ready");
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("cf-revealed");
        observer.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    items.forEach(function (item) { observer.observe(item); });
  }

  window.CF_CONTENT = { articles: ARTICLES, projects: PROJECTS };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
