/**
 * AL ARAB AL MASI — P0/P1 VARIANT & EMPTY-CHOICE HOTFIX (2026-11-30)
 * يحل السبب الجذري لتعطل اختيار المقاس (window.productObj.options === null في SSR)
 * عبر جلب خريطة معرفات الخيارات (Option UUIDs) تلقائياً وتنظيف الخيارات الفارغة "" دون المساس بوظائف السلة أو الدفع.
 */
(function () {
  "use strict";
  if (!/^\/products\//.test(window.location.pathname)) return;

  function cleanEmptyOptionItems() {
    var items = document.querySelectorAll('#product-variants-options ul li');
    for (var i = 0; i < items.length; i++) {
      var val = (items[i].getAttribute("value") || "").trim();
      var txt = (items[i].textContent || "").trim();
      if (!val && !txt) {
        items[i].style.display = "none";
        items[i].setAttribute("aria-hidden", "true");
      }
    }
    var uls = document.querySelectorAll('#product-variants-options ul');
    for (var j = 0; j < uls.length; j++) {
      var visibleLis = Array.prototype.filter.call(uls[j].children, function (li) {
        return li.style.display !== "none";
      });
      if (visibleLis.length === 0) {
        var group = uls[j].closest(".form-group");
        if (group) group.style.display = "none";
      } else if (!uls[j].querySelector("li.active")) {
        visibleLis[0].classList.add("active");
      }
    }
  }

  async function hydrateOptionsMetadata() {
    cleanEmptyOptionItems();
    if (!window.productObj || !window.productObj.has_variants) return;
    if (Array.isArray(window.productObj.options) && window.productObj.options.length > 0) return;

    var parentInput = document.querySelector("#product-parent-id");
    var parentId = (parentInput && parentInput.value) || window.productObj.id;
    if (!parentId) return;

    try {
      var res = await fetch("/api/v1/products/" + encodeURIComponent(parentId) + "/options", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({ attributes: { "__hydrate__": "1" } })
      });
      if (!res.ok) return;
      var data = await res.json();
      if (data && Array.isArray(data.options) && data.options.length > 0) {
        window.productObj.options = data.options;
        if (typeof window.productOptionInputChanged === "function") {
          window.productOptionInputChanged();
        }
      }
    } catch (e) {
      console.warn("[AM-HOTFIX] Could not hydrate product options metadata:", e);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", hydrateOptionsMetadata, { once: true });
  } else {
    hydrateOptionsMetadata();
  }
})();
