(function () {
  "use strict";

  var rootPrefix = window.CF_ROOT_PREFIX || "./";

  function fileUrl(value) {
    if (typeof value !== "string" || value.charAt(0) !== "/" || value.indexOf("//") === 0) return value;
    var suffixIndex = value.search(/[?#]/);
    var pathname = suffixIndex < 0 ? value : value.slice(0, suffixIndex);
    var suffix = suffixIndex < 0 ? "" : value.slice(suffixIndex);
    var relativePath = pathname.replace(/^\/+/, "");

    if (!relativePath) relativePath = "index.html";
    else if (pathname.charAt(pathname.length - 1) === "/") relativePath += "index.html";
    else if (!/\.[^/]+$/.test(relativePath)) relativePath += "/index.html";

    return rootPrefix + relativePath + suffix;
  }

  window.CF_URL = function (value) {
    return window.location.protocol === "file:" ? fileUrl(value) : value;
  };

  function rewriteElement(element) {
    if (!element || element.nodeType !== 1) return;
    ["href", "src", "poster"].forEach(function (attribute) {
      var value = element.getAttribute(attribute);
      if (value && value.charAt(0) === "/" && value.indexOf("//") !== 0) {
        element.setAttribute(attribute, window.CF_URL(value));
      }
    });
  }

  if (document.body) {
    rewriteElement(document.body);
    Array.prototype.forEach.call(document.body.querySelectorAll("[href], [src], [poster]"), rewriteElement);
    if (typeof MutationObserver !== "undefined") {
      var observer = new MutationObserver(function (records) {
        records.forEach(function (record) {
          if (record.type === "attributes") rewriteElement(record.target);
          else Array.prototype.forEach.call(record.addedNodes, function (node) {
            rewriteElement(node);
            if (node.querySelectorAll) {
              Array.prototype.forEach.call(node.querySelectorAll("[href], [src], [poster]"), rewriteElement);
            }
          });
        });
      });
      observer.observe(document.body, {
        attributes: true,
        attributeFilter: ["href", "src", "poster"],
        childList: true,
        subtree: true
      });
    }
  }
})();
