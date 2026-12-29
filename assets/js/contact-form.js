/* ==========================================================================
   ClippFlow — Contact Form with Drag-and-Drop Sample Image Upload
   Supports ?service=<slug> pre-selection and ?offer=2-free-edits banner.
   ========================================================================== */

(function () {
  "use strict";

  var MAX_FILES = 5;
  var MAX_FILE_MB = 25;

  var SERVICES = [
    { slug: "clipping-path", label: "Clipping path — From $0.39 per image" },
    { slug: "background-removal", label: "Background removal — From $0.39 per image" },
    { slug: "image-masking", label: "Image masking — From $0.99 per image" },
    { slug: "shadow", label: "Shadow — From $0.49 per image" },
    { slug: "ghost-mannequin", label: "Ghost mannequin — From $1.19 per image" },
    { slug: "photo-retouching", label: "Photo retouching — From $0.99 per image" },
    { slug: "color-change", label: "Color change — From $0.79 per image" },
    { slug: "multi-clipping-path", label: "Multi-clipping path — From $1.49 per image" }
  ];

  function formatBytes(bytes) {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(2) + " MB";
  }

  function buildSection() {
    var params = new URLSearchParams(window.location.search);
    var selectedSlug = params.get("service") || "";
    var isFreeOffer = params.get("offer") === "2-free-edits";

    var optionsHtml = SERVICES.map(function (s) {
      var sel = s.slug === selectedSlug ? " selected" : "";
      return '<option value="' + s.slug + '"' + sel + ">" + s.label + "</option>";
    }).join("");

    var offerHtml = isFreeOffer
      ? '<div class="cf-ct-offer-banner">' +
          '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#00ffb2" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
            '<polyline points="20 6 9 17 4 12"></polyline>' +
          '</svg>' +
          '<span><strong>2 Free Edits applied!</strong> Upload up to 2 sample photos below and we will return them within 24 hours.</span>' +
        '</div>'
      : "";

    var section = document.createElement("section");
    section.id = "cf-contact-section";
    section.setAttribute("aria-label", "Contact and sample upload");
    section.innerHTML =
      '<div class="cf-ct-container">' +
        '<div class="cf-ct-info">' +
          '<div class="cf-ct-eyebrow"><span class="cf-ct-dot" aria-hidden="true"></span><span>Contact Us</span></div>' +
          '<h1 class="cf-ct-heading">Send Us Your <span>Sample Images.</span></h1>' +
          '<p class="cf-ct-desc">Share your editing instructions and attach sample photos. Our senior retouching team responds with a tailored quote and sample edits within 24 hours.</p>' +
          '<ul class="cf-ct-perks">' +
            '<li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg><span>Get <strong>2 free test edits</strong> before placing a bulk order</span></li>' +
            '<li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg><span>Supports JPG, PNG, WebP, TIFF, PSD, and RAW files</span></li>' +
            '<li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg><span>24–48h standard delivery &amp; strict NDA confidentiality</span></li>' +
          '</ul>' +
        '</div>' +
        '<div class="cf-ct-card">' +
          offerHtml +
          '<form id="cf-contact-form" novalidate>' +
            '<div class="cf-ct-grid">' +
              '<div class="cf-ct-field">' +
                '<label class="cf-ct-label" for="cf-name">Full name</label>' +
                '<input class="cf-ct-input" id="cf-name" name="name" type="text" placeholder="Alex Morgan" required>' +
              '</div>' +
              '<div class="cf-ct-field">' +
                '<label class="cf-ct-label" for="cf-email">Work email</label>' +
                '<input class="cf-ct-input" id="cf-email" name="email" type="email" placeholder="alex@brand.com" required>' +
              '</div>' +
              '<div class="cf-ct-field">' +
                '<label class="cf-ct-label" for="cf-service">Service needed</label>' +
                '<select class="cf-ct-select" id="cf-service" name="service">' + optionsHtml + '</select>' +
              '</div>' +
              '<div class="cf-ct-field">' +
                '<label class="cf-ct-label" for="cf-turnaround">Turnaround</label>' +
                '<select class="cf-ct-select" id="cf-turnaround" name="turnaround">' +
                  '<option value="24-48h">Standard (24–48 hours)</option>' +
                  '<option value="12h">Rush (12 hours)</option>' +
                  '<option value="6h">Express (6 hours)</option>' +
                '</select>' +
              '</div>' +
              '<div class="cf-ct-field cf-ct-field--full">' +
                '<label class="cf-ct-label" for="cf-samples">Sample images <span class="cf-ct-opt">(up to ' + MAX_FILES + ' files, max ' + MAX_FILE_MB + 'MB each)</span></label>' +
                '<div class="cf-ct-dropzone" id="cf-dropzone">' +
                  '<input class="cf-ct-file-input" id="cf-samples" name="samples" type="file" accept="image/*,.psd,.tiff,.tif,.dng,.raw" multiple>' +
                  '<div class="cf-ct-drop-icon" aria-hidden="true">' +
                    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
                      '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>' +
                      '<polyline points="17 8 12 3 7 8"></polyline>' +
                      '<line x1="12" y1="3" x2="12" y2="15"></line>' +
                    '</svg>' +
                  '</div>' +
                  '<p class="cf-ct-drop-title">Drop sample images here or click to browse</p>' +
                  '<p class="cf-ct-drop-sub">JPG, PNG, WebP, TIFF, PSD, or RAW — private &amp; confidential</p>' +
                '</div>' +
                '<div class="cf-ct-previews" id="cf-previews" aria-live="polite"></div>' +
                '<div class="cf-ct-error" id="cf-upload-error" role="alert"></div>' +
              '</div>' +
              '<div class="cf-ct-field cf-ct-field--full">' +
                '<label class="cf-ct-label" for="cf-notes">Editing instructions <span class="cf-ct-opt">(optional)</span></label>' +
                '<textarea class="cf-ct-textarea" id="cf-notes" name="notes" placeholder="Tell us about background color, output format (PNG/PSD/JPEG), shadow preference, or estimated monthly volume..."></textarea>' +
              '</div>' +
              '<div class="cf-ct-field cf-ct-field--full">' +
                '<button type="submit" class="cf-ct-submit">' +
                  '<span>' + (isFreeOffer ? "Submit &amp; Claim 2 Free Edits" : "Send Request &amp; Sample Images") + '</span>' +
                  '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
                    '<line x1="5" y1="12" x2="19" y2="12"></line>' +
                    '<polyline points="12 5 19 12 12 19"></polyline>' +
                  '</svg>' +
                '</button>' +
                '<div class="cf-ct-error" id="cf-form-error" role="alert"></div>' +
              '</div>' +
            '</div>' +
          '</form>' +
          '<div class="cf-ct-success" id="cf-contact-success" hidden></div>' +
        '</div>' +
      '</div>';

    return section;
  }

  function wireForm(section) {
    var form = section.querySelector("#cf-contact-form");
    var fileInput = section.querySelector("#cf-samples");
    var dropzone = section.querySelector("#cf-dropzone");
    var previews = section.querySelector("#cf-previews");
    var uploadError = section.querySelector("#cf-upload-error");
    var formError = section.querySelector("#cf-form-error");
    var successBox = section.querySelector("#cf-contact-success");

    var selectedFiles = [];

    function renderPreviews() {
      previews.innerHTML = "";
      selectedFiles.forEach(function (file, idx) {
        var card = document.createElement("div");
        card.className = "cf-ct-thumb";

        var rmBtn = document.createElement("button");
        rmBtn.type = "button";
        rmBtn.className = "cf-ct-thumb-remove";
        rmBtn.setAttribute("aria-label", "Remove " + file.name);
        rmBtn.textContent = "×";
        rmBtn.addEventListener("click", function () {
          selectedFiles.splice(idx, 1);
          uploadError.textContent = "";
          renderPreviews();
        });
        card.appendChild(rmBtn);

        if (file.type && file.type.indexOf("image/") === 0) {
          var img = document.createElement("img");
          img.alt = file.name;
          var url = URL.createObjectURL(file);
          img.src = url;
          img.addEventListener("load", function () { URL.revokeObjectURL(url); });
          card.appendChild(img);
        } else {
          var ext = (file.name.split(".").pop() || "FILE").toUpperCase();
          var fb = document.createElement("div");
          fb.className = "cf-ct-thumb-fallback";
          fb.textContent = ext;
          card.appendChild(fb);
        }

        var nameEl = document.createElement("div");
        nameEl.className = "cf-ct-thumb-name";
        nameEl.textContent = file.name;
        card.appendChild(nameEl);

        var sizeEl = document.createElement("div");
        sizeEl.className = "cf-ct-thumb-size";
        sizeEl.textContent = formatBytes(file.size);
        card.appendChild(sizeEl);

        previews.appendChild(card);
      });
    }

    function addFiles(fileList) {
      uploadError.textContent = "";
      var files = Array.prototype.slice.call(fileList || []);
      for (var i = 0; i < files.length; i++) {
        var f = files[i];
        if (selectedFiles.length >= MAX_FILES) {
          uploadError.textContent = "Maximum " + MAX_FILES + " sample images allowed per request.";
          break;
        }
        if (f.size > MAX_FILE_MB * 1024 * 1024) {
          uploadError.textContent = '"' + f.name + '" exceeds the ' + MAX_FILE_MB + "MB limit.";
          continue;
        }
        selectedFiles.push(f);
      }
      renderPreviews();
    }

    fileInput.addEventListener("change", function () {
      addFiles(fileInput.files);
      fileInput.value = "";
    });

    ["dragenter", "dragover"].forEach(function (ev) {
      dropzone.addEventListener(ev, function (e) {
        e.preventDefault();
        dropzone.classList.add("is-dragover");
      });
    });

    ["dragleave", "drop"].forEach(function (ev) {
      dropzone.addEventListener(ev, function (e) {
        e.preventDefault();
        dropzone.classList.remove("is-dragover");
      });
    });

    dropzone.addEventListener("drop", function (e) {
      if (e.dataTransfer && e.dataTransfer.files) {
        addFiles(e.dataTransfer.files);
      }
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      formError.textContent = "";

      var name = form.querySelector("#cf-name").value.trim();
      var email = form.querySelector("#cf-email").value.trim();
      var serviceEl = form.querySelector("#cf-service");
      var serviceLabel = serviceEl.options[serviceEl.selectedIndex].text;

      if (!name) {
        formError.textContent = "Please enter your name.";
        form.querySelector("#cf-name").focus();
        return;
      }
      if (!email || email.indexOf("@") === -1) {
        formError.textContent = "Please enter a valid work email address.";
        form.querySelector("#cf-email").focus();
        return;
      }

      form.hidden = true;
      successBox.hidden = false;
      successBox.innerHTML =
        '<h3>Request received, ' + name.replace(/[<>&"]/g, "") + '!</h3>' +
        '<p>Service: <strong>' + serviceLabel + '</strong><br>' +
        'Sample images attached: <strong>' + selectedFiles.length + '</strong><br>' +
        'We will reply to <strong>' + email.replace(/[<>&"]/g, "") + '</strong> within 24 hours.</p>' +
        '<button type="button" class="cf-ct-reset" id="cf-reset-btn">Send another request</button>';

      successBox.querySelector("#cf-reset-btn").addEventListener("click", function () {
        form.reset();
        selectedFiles = [];
        renderPreviews();
        successBox.hidden = true;
        form.hidden = false;
      });
    });
  }

  function mount() {
    if (document.getElementById("cf-contact-section")) return;
    document.body.classList.add("cf-contact-page");

    var section = buildSection();
    document.body.appendChild(section);
    wireForm(section);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
