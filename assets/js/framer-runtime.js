/* Framer Runtime & Page Helpers (extracted from exported inline scripts) */

/* 1. Editor bar preload check */
try{if(localStorage.getItem("__framer_force_showing_editorbar_since")){const n=document.createElement("link");n.rel="modulepreload";n.href="https://framer.com/edit/init.mjs";document.head.appendChild(n)}}catch(e){}

/* 2. Framer event/scheduler/interaction bootstrapper */
((s,k,r)=>{let a=new Set,l=new Set,f=!1;function F(){f=!1;let e=[...l];l.clear();for(let n of e)n()}function w(e){l.add(e),!f&&(f=!0,requestAnimationFrame(F))}function D(){for(;a.size;){let e=a.values().next().value;a.delete(e),e()}}let M="scheduler"in s&&"postTask"in scheduler?e=>{scheduler.postTask(e,{priority:"background"})}:e=>setTimeout(e,1),P=new Promise(e=>{s.addEventListener("load",()=>{e()})}).then(()=>{P=void 0}),B="scheduling"in navigator&&typeof navigator.scheduling?.isInputPending=="function"?navigator.scheduling.isInputPending.bind(navigator.scheduling):()=>!1;async function U(e,n){a.add(e);let t;if(n&&r.readyState!=="complete"&&await P,!a.has(e))return;if(r.hidden){a.delete(e),e();return}let i=()=>{M(()=>{a.delete(e)&&e()})};w(()=>{B()?w(i):i()})}function c(e,n=!1){if(r.hidden){e();return}U(e,n)}let p,g;async function A(){return new Promise(e=>{let n=()=>{a.delete(e),e()};g=n,setTimeout(n,150),a.add(e)})}function j(e){e.button===0&&(p=A())}function v(){p=void 0,g?.(),g=void 0}r.addEventListener("mousedown",j,!0),r.addEventListener("click",v,!0),r.addEventListener("visibilitychange",()=>{r.hidden&&(D(),v())},!0),r.addEventListener("pagehide",()=>{v(),D()},!0);let S=r.addEventListener,T=r.removeEventListener,C=["click","auxclick","mousedown","keyup","submit"];function I(e,n){let t=[],i=[],o;for(o in e){if(typeof e[o]=="function")continue;let u=n[o];u===void 0?i.push(o):e[o]!==u&&t.push(o)}(t.length||i.length)&&console.log(`Different: ${t.join(", ")}`,`Missing: ${i.join(", ")}`)}let m=new WeakMap;function W(e){let n=m.get(e);if(n)return n;let t=async function(o){let u;o.type==="mousedown"&&o.button===0&&await p,c(()=>{typeof e=="function"?e.call(this,o):e.handleEvent(o)})};return m.set(e,t),t}r.addEventListener=function(e,n,t){if(n&&C.includes(e)){S.call(this,e,W(n),t);return}S.call(this,e,n,t)},r.removeEventListener=function(e,n,t){T.call(this,e,n,t);let i=n&&m.get(n);i&&T.call(this,e,i,t)};function _(e){return function(...t){return c(()=>{e.apply(this,t)},!0),!0}}function G(e){if(e.__f)return;let n=e.push;Object.defineProperty(e,"push",{enumerable:!0,get(){return n},set(t){t!==n&&(n=t?_(t):void 0)}}),Object.defineProperty(e,"__f",{enumerable:!1,value:!0})}function V(){let e=s.dataLayer;e&&(G(e),Object.defineProperty(s,"dataLayer",{enumerable:!0,get(){return e},set(n){n!==e&&(e=n,e&&G(e))}}))}let y=new MutationObserver(()=>{if(r.readyState==="complete"&&!("dataLayer"in s)){y.disconnect();return}"dataLayer"in s&&(y.disconnect(),V())});y.observe(r.documentElement,{childList:!0,subtree:!0});function L(e,n){let t=e.__proto__[n]??e[n],i,o=0;function u(d){let E=o++;function x(...O){(i===void 0||E>=i)&&t.apply(this,O),d&&c(()=>{let b=i;i=b===void 0?E:Math.max(b,E);try{d.apply(this,O)}finally{i=b}})}return x}let h=u();Object.defineProperty(e,n,{enumerable:!0,get(){return h},set(d){d!==h&&(h=d?u(d):void 0)}})}L(k,"pushState"),L(k,"replaceState"),L(HTMLFormElement.prototype,"submit")})(window,window.history,document);

/* 3. Nested link click/auxclick/keydown handler */
(()=>{function u(){function n(t,e,i){let r=document.createElement("a");r.href=t,r.target=i,r.rel=e,document.body.appendChild(r),r.click(),r.remove()}function o(t){if(this.dataset.hydrated){this.removeEventListener("click",o);return}t.preventDefault(),t.stopPropagation();let e=this.getAttribute("href");if(!e)return;if(/Mac|iPod|iPhone|iPad/u.test(navigator.userAgent)?t.metaKey:t.ctrlKey)return n(e,"","_blank");let r=this.getAttribute("rel")??"",c=this.getAttribute("target")??"";n(e,r,c)}function a(t){if(this.dataset.hydrated){this.removeEventListener("auxclick",o);return}t.preventDefault(),t.stopPropagation();let e=this.getAttribute("href");e&&n(e,"","_blank")}function s(t){if(this.dataset.hydrated){this.removeEventListener("keydown",s);return}if(t.key!=="Enter")return;t.preventDefault(),t.stopPropagation();let e=this.getAttribute("href");if(!e)return;let i=this.getAttribute("rel")??"",r=this.getAttribute("target")??"";n(e,i,r)}document.querySelectorAll("[data-nested-link]").forEach(t=>{t instanceof HTMLElement&&(t.addEventListener("click",o),t.addEventListener("auxclick",a),t.addEventListener("keydown",s))})}return u})()()

/* 4. Preserve URL query params on internal links */
!function(){var w="framer_variant";function u(a,r){let e=r.indexOf("#"),t=e===-1?r:r.substring(0,e),o=e===-1?"":r.substring(e),n=t.indexOf("?"),h=n===-1?t:t.substring(0,n),d=n===-1?"":t.substring(n),s=new URLSearchParams(d),m=new URLSearchParams(a);for(let[i,l]of m)s.has(i)||i!==w&&s.append(i,l);let c=s.toString();return c===""?t+o:h+"?"+c+o}var g='div#main a[href^="#"],div#main a[href^="/"],div#main a[href^="."]',f="div#main a[data-framer-preserve-params]",S=document.currentScript?.hasAttribute("data-preserve-internal-params");if(window.location.search&&!navigator.webdriver&&!/bot|-google|google-|yandex|ia_archiver|crawl|spider/iu.test(navigator.userAgent)){let a=document.querySelectorAll(S?`${g},${f}`:f);for(let r of a){let e=u(window.location.search,r.href);r.setAttribute("href",e)}}
}()

/* 5. NODE_ENV shim for Framer bundle */
typeof document<"u"&&(window.process={...window.process,env:{...window.process?.env,NODE_ENV:"production"}});

/* 6. Lenis smooth scroll initializer */
(function(){
  if(typeof Lenis==="undefined")return;
  var lenis=new Lenis({duration:1.2,easing:function(t){return Math.min(1,1.001-Math.pow(2,-10*t));},smoothWheel:true});
  function raf(time){lenis.raf(time);requestAnimationFrame(raf);}
  requestAnimationFrame(raf);
})();

/* 7. Remove Framer badge container if injected at runtime */
(function(){
  function removeBadge(){
    var el = document.getElementById("__framer-badge-container");
    if (el) el.remove();
    document.querySelectorAll(".__framer-badge, .framer-badge").forEach(function(n){ n.remove(); });
  }
  removeBadge();
  if (typeof MutationObserver !== "undefined" && document.body) {
    new MutationObserver(removeBadge).observe(document.body, { childList: true, subtree: false });
  }
})();

/* 8. Remove ALL Framer custom dot-circle cursor hosts & attributes at runtime */
(function(){
  var CURSOR_SELECTOR = [
    "#__framer-cursors-host",
    "#framer-cursors-host",
    "[id*='cursor-host']",
    "[id*='cursors-host']",
    "[data-framer-cursors-host]",
    "[data-framer-cursor-host]",
    "[data-framer-component-type='CustomCursor']",
    "[data-framer-name='Cursor']",
    "[data-framer-name='Custom Cursor']",
    ".framer-lib-cursors-host",
    "[class*='cursors-host']",
    "[class*='cursor-follower']"
  ].join(", ");

  function removeCustomCursor(){
    // 1. Remove known Framer cursor hosts
    document.querySelectorAll(CURSOR_SELECTOR).forEach(function(n){ n.remove(); });
    // 2. Remove cursor-hiding class & data-framer-cursor triggers
    document.querySelectorAll(".framer-cursor-none").forEach(function(n){ n.classList.remove("framer-cursor-none"); });
    document.querySelectorAll("[data-framer-cursor]").forEach(function(n){ n.removeAttribute("data-framer-cursor"); });
    // 3. Remove any fixed pointer-events:none portal directly on body (Framer's ring/dot cursor overlay)
    if (document.body) {
      var kids = document.body.children;
      for (var i = kids.length - 1; i >= 0; i--) {
        var el = kids[i];
        if (el.id === "cf-site-chrome" || el.id === "main" || el.id === "__framer-badge-container") continue;
        if (el.tagName !== "DIV") continue;
        var st = el.getAttribute("style") || "";
        var cs = window.getComputedStyle(el);
        var isOverlay = (cs.position === "fixed" && cs.pointerEvents === "none" && parseInt(cs.zIndex, 10) >= 100000);
        if (isOverlay || (st.indexOf("pointer-events: none") !== -1 && st.indexOf("position: fixed") !== -1 && st.indexOf("z-index") !== -1)) {
          el.style.display = "none";
          el.style.visibility = "hidden";
          el.style.opacity = "0";
        }
      }
    }
  }
  removeCustomCursor();
  if (typeof MutationObserver !== "undefined" && document.body) {
    new MutationObserver(removeCustomCursor).observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["class", "data-framer-cursor"]
    });
  }
})();

/* 9. Non-destructive Photo Editing copy sync & utility link removal (runs safely alongside Framer hydration) */
(function(){
  var REPLACEMENTS = [
    ["ClippFlow | Video Editing Agency for Viral Content", "ClippFlow | Photo Editing Agency for Visual Brands"],
    ["We turn raw footage into scroll-stopping short-form videos that grow your brand.", "We turn raw photos into studio-grade visual assets that grow your brand."],
    ["Meet the team behind ClippFlow and learn how we turn raw video into viral content that scales brands.", "Meet the team behind ClippFlow and learn how we turn raw photos into polished visuals that scale brands."],
    ["Our team produces high quality viral digital content.", "Our team delivers studio-grade edited brand photography."],
    ["We publish the assets and drive business growth.", "We retouch every detail and elevate your brand."],
    ["Views Into Revenue", "Photos Into Revenue"],
    ["We create and manage high-performance social media content engineered to capture attention and scale your brand.", "We retouch and polish high-impact brand photography engineered to capture attention and scale your sales."],
    ["Total Views Generated", "Total Photos Edited"],
    ["We are a team of creators and strategists dedicated to turning your brand\u2019s social media views into measurable business growth", "We are a team of retouchers and colorists dedicated to turning your brand\u2019s raw photography into measurable business growth"],
    ["We are a team of creators and strategists dedicated to turning your brand's social media views into measurable business growth", "We are a team of retouchers and colorists dedicated to turning your brand's raw photography into measurable business growth"],
    ["From high-converting short-form videos to full-scale social media management, we handle everything to scale your brand.", "From high-end portrait retouching to e-commerce product editing, we handle every pixel to scale your brand."],
    ["We turn your raw footage into viral clips.", "We turn raw photos into studio-grade visuals."],
    ["We turn your raw footage into", "We turn raw photos into"],
    ["Short-Form Video", "Photo Retouching"],
    ["We produce highly engaging videos for social media.", "We retouch portraits, fashion, and brand imagery."],
    ["Viral Concept and Script Creation", "Color Grading and Tone Correction"],
    ["Premium Editing and Motion Graphics", "Skin Retouching and Blemish Removal"],
    ["Dynamic Sound Design and Mixing", "Background Removal and Clean Cutouts"],
    ["Social Media Growth", "Product Photo Editing"],
    ["Automated Content Scheduling and Posting", "E-Commerce Shadow and Reflection Work"],
    ["We use analytics to optimize your content strategy.", "We craft consistent color profiles across every shoot."],
    ["Comprehensive Social Media Account Audit", "Full Image Quality and Lighting Audit"],
    ["Strategic Content Calendar Growth Planning", "Batch Editing for Catalogs and Lookbooks"],
    ["Real Time Viral Trend Tracking", "Real Estate HDR and Sky Replacement"],
    ["Take a look at the high-converting content and viral strategies we have engineered for growing brands.", "Take a look at the polished catalogs and retouching work we have delivered for growing brands."],
    ["We engineered highly viral video hooks that instantly captured targeted audience attention.", "We delivered crisp product cutouts and color grading that boosted catalog conversions."],
    ["We turned simple workout footage into short videos that drove thousands of app installs.", "We retouched lifestyle fitness shoots into cohesive campaign visuals that drove app installs."],
    ["Launching a Fitness App Through Short Videos", "Launching a Fitness App With Retouched Visuals"],
    ["Consistent daily posting combined with organic engagement grew this creator community rapidly.", "Cohesive portrait retouching and color grading helped this creator brand stand out fast."],
    ["Our team built automated retargeting funnels to convert cold website traffic into leads.", "Our team delivered clean SaaS product mockups and team portraits that lifted conversions."],
    ["Deep competitor research helped us create a highly optimized content calendar framework.", "Natural HDR blending and sky replacement helped this local business win more bookings."],
    ["Organic Views", "Edited Assets"],
    ["Content Strategy", "Color Grading"],
    ["Custom Frameworks", "HDR Blending"],
    ["Data-Driven Execution", "Pixel-Perfect Detail"],
    ["We combine data-driven strategies with premium creative execution to scale your digital brand authority.", "We combine calibrated color workflows with meticulous retouching to elevate your visual identity."],
    ["This agency revamped our social media and doubled our sales.", "This studio transformed our product photos and doubled our sales."],
    ["Our short videos now bring in more leads than all our ads combined.", "Our retouched lookbooks now convert more shoppers than our ads."],
    ["Their editing made our brand impossible to scroll past.", "Their retouching made our brand photos look truly editorial."],
    ["Choose the perfect plan tailored to supercharge your brand growth without any hidden costs.", "Choose the perfect editing plan tailored to your photo volume with zero hidden costs."],
    ["Perfect for growing brands looking to scale content production.", "Perfect for growing brands needing consistent photo editing."],
    ["12 Viral Short-Form Videos", "120 Edited Product Photos"],
    ["Custom Growth Content Strategy", "Custom Color Grading Profile"],
    ["Standard Content Scheduling Dashboard", "Clean Background Removal Included"],
    ["30 Premium Short-Form Videos", "350 Retouched Brand Photos"],
    ["Advanced Growth Content Strategy", "High-End Portrait & Fashion Retouch"],
    ["Full Social Media Management", "Dedicated Senior Retoucher"],
    ["Find quick answers to all your common questions about our premium agency growth services.", "Find quick answers to common questions about our professional photo editing services."],
    ["Most clients notice significant increases in video views and organic profile engagement within the first 30 days of launching our custom content strategy.", "Most orders are delivered within 24 to 48 hours with color-calibrated, print- and web-ready files ready for immediate publishing."],
    ["What platforms do you specialize in for video content?", "What types of photo editing do you specialize in?"],
    ["We specialize in Instagram Reels, TikTok, and YouTube Shorts, creating platform-native videos built to grab attention and drive real engagement.", "We specialize in e-commerce product editing, portrait and fashion retouching, background removal, color grading, photo restoration, and real estate HDR."],
    ["Do we need to provide our own video footage?", "What file formats do you accept for editing?"],
    ["No, you don't have to. We can work with your existing footage or handle the full production, from scripting and shooting to editing and final delivery.", "We accept RAW, DNG, TIFF, PSD, PNG, and JPEG files and return high-resolution layered PSDs, transparent PNGs, or web-optimized JPEGs."],
    ["Expert tips and strategies to help you master digital content creation.", "Expert tips and workflows to help you master professional photo editing."],
    ["Editing Tricks That Make Videos Viral", "Retouching Tricks That Elevate Every Photo"],
    ["How to Create Viral Content", "How to Master Color Grading"],
    ["Secrets to Keeping Viewers Hooked Longer", "Secrets to Clean Portrait Retouching"],
    ["How to Master the 3-Second Hook", "Mastering Product Photo Cutouts"],
    ["Stop Scrolling and Start Scaling Now", "Restore Old Photos Like a Pro"],
    ["Turn Casual Viewers Into Loyal Buyers", "Turn Casual Browsers Into Buyers"],
    ["Why Short-Form Content Rules Social Media", "Why HDR Editing Wins Real Estate"],
    ["Build a Sustainable Content Creation Engine", "Build a Repeatable Photo Editing Workflow"],
    ["Grow Your Brand Without Growing Your Workload", "Scale Your Catalog Without Extra Headcount"],
    ["Brand Growth", "Retouching Tips"],
    ["Video Editing Agency", "Photo Editing Agency"],
    ["video editing agency", "photo editing agency"],
    ["short-form videos", "edited photos"],
    ["Short-Form Videos", "Edited Photos"],
    ["short-form video", "photo retouching"],
    ["short videos", "edited photos"],
    ["raw footage", "raw photos"],
    ["video footage", "raw photo files"],
    ["video projects", "photo projects"],
    ["video hooks", "visual accents"],
    ["video content", "photo assets"],
    ["video views", "catalog clicks"],
    ["New Followers", "Color Profiles"],
    ["Inbound Leads", "Repeat Clients"],
    ["Profit Generated", "Revenue Lifted"],
    ["viral content", "polished visuals"],
    ["Viral Content", "Polished Visuals"],
    ["viral clips", "crisp visuals"],
    ["scroll-stopping", "studio-grade"],
    ["Motion Graphics", "Color Grading"],
    ["Sound Design", "Shadow Work"],
    ["viral video", "edited photo"]
  ];

  var UTILITY_LABELS = { "Style Guide": true, "Licence": true, "License": true, "Changelog": true };

  function rewriteString(s){
    var out = s;
    for (var i = 0; i < REPLACEMENTS.length; i++) {
      var pair = REPLACEMENTS[i];
      if (out.indexOf(pair[0]) !== -1) {
        out = out.split(pair[0]).join(pair[1]);
      }
    }
    return out;
  }

  function applyTextAndCleanup(root){
    if (!root) return;
    if (document.title && document.title.indexOf("Video") !== -1 || document.title.indexOf("Viral") !== -1 || document.title.indexOf("Framer") !== -1) {
      document.title = rewriteString(document.title);
    }

    // Remove utility footer links if Framer re-hydrates them
    var links = (root.querySelectorAll ? root.querySelectorAll('a[href*="style-guide"], a[href*="licence"], a[href*="changelog"]') : []);
    for (var l = 0; l < links.length; l++) {
      var wrap = links[l].closest('[data-framer-name="Style Guide"], [data-framer-name="Licence"], [data-framer-name="License"], [data-framer-name="Changelog"]') || links[l].parentElement;
      if (wrap && wrap.style) wrap.style.display = "none";
    }
    var named = (root.querySelectorAll ? root.querySelectorAll('[data-framer-name="Style Guide"], [data-framer-name="Licence"], [data-framer-name="License"], [data-framer-name="Changelog"]') : []);
    for (var k = 0; k < named.length; k++) {
      named[k].style.display = "none";
    }

    // Walk text nodes only (never alters DOM structure, classes, styles, or event handlers)
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false);
    var node;
    while ((node = walker.nextNode())) {
      var parent = node.parentNode;
      if (!parent || parent.nodeName === "SCRIPT" || parent.nodeName === "STYLE") continue;
      var val = node.nodeValue;
      if (!val || val.trim().length < 3) continue;
      if (UTILITY_LABELS[val.trim()]) {
        var holder = parent.closest && parent.closest('[data-framer-component-type="RichTextContainer"]');
        if (holder) holder.style.display = "none";
        continue;
      }
      var next = rewriteString(val);
      if (next !== val) node.nodeValue = next;
    }
  }

  function start(){
    applyTextAndCleanup(document.body);
    if (typeof MutationObserver !== "undefined" && document.body) {
      var scheduled = false;
      var mo = new MutationObserver(function(){
        if (scheduled) return;
        scheduled = true;
        requestAnimationFrame(function(){
          scheduled = false;
          applyTextAndCleanup(document.body);
        });
      });
      mo.observe(document.body, { childList: true, subtree: true, characterData: true });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
