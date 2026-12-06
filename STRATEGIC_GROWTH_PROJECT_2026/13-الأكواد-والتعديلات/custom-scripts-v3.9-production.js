/**
 * Al Arab Almasi | Zid Soft | Custom JS v3.8 (Production Verified)
 * - Injects early preconnect for media.zid.store
 * - Nearest-Size Smart Auto-Snap (XS -> S instead of XXL) + 4.5s customer notice
 * - Suppresses duplicate notify-me form when in stock & supports both المقاس and الطول
 * - Single deferred idle pass on window.load (TBT green, CLS = 0, zero Forced Reflow)
 */
(function () {
  "use strict";

  var deferredDone = false;
  var WIDTH_ORDER = ["XS", "S", "M", "L", "XL", "XXL", "XXXL"];

  function scheduleIdle(fn, fallbackMs) {
    if (typeof window.requestIdleCallback === "function") {
      window.requestIdleCallback(fn, { timeout: fallbackMs || 1500 });
    } else {
      setTimeout(fn, fallbackMs || 350);
    }
  }

  function ensurePreconnect(origin) {
    var head = document.head;
    if (!head || head.querySelector('link[rel="preconnect"][href="' + origin + '"]')) return;
    var link = document.createElement("link");
    link.rel = "preconnect";
    link.href = origin;
    link.crossOrigin = "anonymous";
    head.appendChild(link);
  }

  function cleanJsonAlt(rawAlt) {
    if (!rawAlt) return "";
    var trimmed = rawAlt.trim();
    if (trimmed.charAt(0) === "{" && trimmed.indexOf('"ar"') !== -1) {
      try {
        var parsed = JSON.parse(trimmed);
        if (parsed && typeof parsed.ar === "string" && parsed.ar.trim()) {
          return parsed.ar.trim();
        }
      } catch (e) {
        var m = trimmed.match(/"ar"\s*:\s*"([^"]+)/);
        if (m && m[1]) return m[1].trim();
      }
    }
    return trimmed;
  }

  function applyCriticalFixes() {
    var doc = document;
    var body = doc.body;
    if (!body) return;

    ensurePreconnect("https://media.zid.store");
    doc.documentElement.classList.remove("no-js");

    var viewport = doc.querySelector('meta[name="viewport"]');
    if (viewport) {
      viewport.setAttribute("content", "width=device-width, initial-scale=1, maximum-scale=5");
    }

    var main = doc.querySelector("body > div.app > div.main.app-content, div.app > .app-content, main, [role='main']");
    if (main) {
      if (main.tagName.toLowerCase() !== "main" && !main.getAttribute("role")) {
        main.setAttribute("role", "main");
      }
      if (!main.id) main.id = "am-main-content";
      if (!main.hasAttribute("tabindex")) main.setAttribute("tabindex", "-1");
      if (!doc.getElementById("am-skip-link")) {
        var skip = doc.createElement("a");
        skip.id = "am-skip-link";
        skip.className = "am-skip-link";
        skip.href = "#" + main.id;
        skip.textContent = "الانتقال إلى المحتوى الرئيسي";
        body.insertBefore(skip, body.firstChild);
      }
    }

    var menuBtns = doc.querySelectorAll('button.ic.menu, button[onclick*="openSlidingMenu"]');
    for (var i = 0; i < menuBtns.length; i++) {
      menuBtns[i].setAttribute("aria-label", "فتح القائمة الرئيسية");
      menuBtns[i].setAttribute("tabindex", "0");
    }

    var backBtns = doc.querySelectorAll("button.ic-menu-back");
    for (var b = 0; b < backBtns.length; b++) {
      if (!backBtns[b].getAttribute("aria-label")) {
        backBtns[b].setAttribute("aria-label", "العودة للصفحة السابقة");
      }
    }

    var cartLinks = doc.querySelectorAll("a.a-shopping-cart, a[href*='/cart']");
    for (var j = 0; j < cartLinks.length; j++) {
      if (!cartLinks[j].textContent.trim() && !cartLinks[j].getAttribute("aria-label")) {
        cartLinks[j].setAttribute("aria-label", "سلة التسوق");
      }
    }

    var heroImg = doc.querySelector("img.slider-image-0");
    if (heroImg) {
      heroImg.setAttribute("fetchpriority", "high");
      heroImg.setAttribute("loading", "eager");
      heroImg.setAttribute("decoding", "sync");
      if (!heroImg.getAttribute("alt") || !heroImg.getAttribute("alt").trim()) {
        heroImg.setAttribute("alt", "العرب الماسي — ثياب سعودية رجالية وأشمغة فاخرة");
      }
      if (!heroImg.getAttribute("width")) {
        heroImg.setAttribute("width", "1110");
        heroImg.setAttribute("height", "475");
      }
    }
  }

  function optionDistance(valA, valB) {
    var a = String(valA || "").trim().toUpperCase();
    var b = String(valB || "").trim().toUpperCase();
    if (a === b) return 0;
    var iA = WIDTH_ORDER.indexOf(a);
    var iB = WIDTH_ORDER.indexOf(b);
    if (iA !== -1 && iB !== -1) return Math.abs(iA - iB);
    var nA = parseFloat(a);
    var nB = parseFloat(b);
    if (!isNaN(nA) && !isNaN(nB)) return Math.abs(nA - nB);
    return 50;
  }

  function initProductVariantHelper() {
    if (!/^\/products\//.test(location.pathname)) return;
    var doc = document;
    var optionsWrap = doc.getElementById("product-variants-options");
    if (!optionsWrap) return;

    var titleEl = doc.querySelector("h1");
    var hasWidth = !!optionsWrap.querySelector('ul[name="العرض"]');
    var hasLength = !!(optionsWrap.querySelector('ul[name="المقاس"]') || optionsWrap.querySelector('ul[name="الطول"]'));
    if (titleEl && titleEl.textContent.indexOf("ثوب العرب") !== -1 && hasWidth && hasLength && !doc.querySelector(".am-thobe-size-help")) {
      var guideLink = doc.createElement("a");
      guideLink.className = "am-thobe-size-help";
      guideLink.href = "/pages/thob-size-guide-dalil-maqasat";
      guideLink.textContent = "محتار في مقاس ثوبك؟ دليل المقاسات";
      optionsWrap.parentNode.insertBefore(guideLink, optionsWrap);
    }

    var variants = (window.productObj && Array.isArray(window.productObj.variants)) ? window.productObj.variants : [];
    var selectionSection = doc.querySelector("section.product-selection") || optionsWrap.parentNode;
    var isAutoSnapping = false;
    var toastTimer = null;

    function isVariantAvailable(v) {
      if (!v || v.unavailable === true) return false;
      if (v.is_infinite === true || v.quantity === null || typeof v.quantity === "undefined") return true;
      return Number(v.quantity) > 0;
    }

    function getOptionVal(li) {
      return ((li && (li.getAttribute("value") || li.textContent)) || "").trim();
    }

    function getSelectedMap() {
      var map = {};
      var uls = optionsWrap.querySelectorAll("ul[name]");
      for (var i = 0; i < uls.length; i++) {
        var name = (uls[i].getAttribute("name") || "").trim();
        var active = uls[i].querySelector("li.active, li.selected, li[aria-selected='true']");
        var val = getOptionVal(active);
        if (name && val) map[name] = val;
      }
      return map;
    }

    function getAttrVal(v, name) {
      if (!v || !Array.isArray(v.attributes)) return "";
      for (var a = 0; a < v.attributes.length; a++) {
        if (String(v.attributes[a].name || "").trim() === name) {
          return String(v.attributes[a].value || "").trim();
        }
      }
      return "";
    }

    function matchesAttrs(v, attrsMap) {
      if (!v || !Array.isArray(v.attributes)) return false;
      for (var key in attrsMap) {
        if (!Object.prototype.hasOwnProperty.call(attrsMap, key)) continue;
        if (getAttrVal(v, key) !== attrsMap[key]) return false;
      }
      return true;
    }

    function hasAvailableMatch(attrsMap) {
      for (var i = 0; i < variants.length; i++) {
        if (isVariantAvailable(variants[i]) && matchesAttrs(variants[i], attrsMap)) return true;
      }
      return false;
    }

    function showSnapToast(msg) {
      var toast = doc.getElementById("am-snap-toast");
      if (!toast) {
        toast = doc.createElement("div");
        toast.id = "am-snap-toast";
        toast.className = "am-snap-toast";
        toast.setAttribute("role", "status");
        toast.setAttribute("aria-live", "polite");
        optionsWrap.parentNode.insertBefore(toast, optionsWrap.nextSibling);
      }
      toast.textContent = msg;
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(function () {
        if (toast && toast.parentNode) toast.parentNode.removeChild(toast);
      }, 4500);
    }

    function syncStockClass() {
      if (!selectionSection) return;
      var addBtn = doc.querySelector(".btn-add-to-cart");
      var btnReady = !!(addBtn && !addBtn.disabled && addBtn.getAttribute("aria-disabled") !== "true");
      selectionSection.classList.toggle("am-variant-in-stock", btnReady);
    }

    function updateVisualAvailability() {
      syncStockClass();
      if (!variants.length) return;

      var selected = getSelectedMap();
      var uls = optionsWrap.querySelectorAll("ul[name]");
      for (var u = 0; u < uls.length; u++) {
        var groupName = (uls[u].getAttribute("name") || "").trim();
        var items = uls[u].querySelectorAll("li");
        for (var k = 0; k < items.length; k++) {
          var val = getOptionVal(items[k]);
          if (!val) continue;
          var probe = {};
          for (var sKey in selected) {
            if (Object.prototype.hasOwnProperty.call(selected, sKey) && sKey !== groupName) {
              probe[sKey] = selected[sKey];
            }
          }
          probe[groupName] = val;
          items[k].classList.toggle("am-opt-unmatched", !hasAvailableMatch(probe));
        }
      }
    }

    function autoSnapNearest(clickedGroupName) {
      if (!variants.length || isAutoSnapping) return;
      var selected = getSelectedMap();
      if (!clickedGroupName || !selected[clickedGroupName]) return;
      if (hasAvailableMatch(selected)) return;

      var partial = {};
      partial[clickedGroupName] = selected[clickedGroupName];

      var bestVariant = null;
      var bestScore = Infinity;
      for (var i = 0; i < variants.length; i++) {
        if (!isVariantAvailable(variants[i]) || !matchesAttrs(variants[i], partial)) continue;
        var score = 0;
        for (var key in selected) {
          if (Object.prototype.hasOwnProperty.call(selected, key) && key !== clickedGroupName) {
            score += optionDistance(getAttrVal(variants[i], key), selected[key]);
          }
        }
        if (score < bestScore) {
          bestScore = score;
          bestVariant = variants[i];
        }
      }
      if (!bestVariant) return;

      isAutoSnapping = true;
      var changedNotes = [];
      var uls = optionsWrap.querySelectorAll("ul[name]");
      for (var u = 0; u < uls.length; u++) {
        var gName = (uls[u].getAttribute("name") || "").trim();
        if (!gName || gName === clickedGroupName) continue;
        var desired = getAttrVal(bestVariant, gName);
        if (!desired || desired === selected[gName]) continue;
        var items = uls[u].querySelectorAll("li");
        for (var k = 0; k < items.length; k++) {
          if (getOptionVal(items[k]) === desired) {
            items[k].click();
            changedNotes.push(gName + " إلى " + desired);
            break;
          }
        }
      }
      if (changedNotes.length) {
        showSnapToast("تم ضبط " + changedNotes.join(" و") + " تلقائياً لتوفره مع " + clickedGroupName + " " + selected[clickedGroupName]);
      }
      setTimeout(function () {
        isAutoSnapping = false;
        updateVisualAvailability();
      }, 260);
    }

    updateVisualAvailability();
    window.addEventListener("load", function () {
      setTimeout(updateVisualAvailability, 250);
    }, { once: true });

    optionsWrap.addEventListener("click", function (ev) {
      if (isAutoSnapping) return;
      var li = ev.target && ev.target.closest ? ev.target.closest("li") : null;
      var ul = li && li.closest ? li.closest("ul[name]") : null;
      var groupName = ul ? (ul.getAttribute("name") || "").trim() : "";
      setTimeout(function () {
        autoSnapNearest(groupName);
        updateVisualAvailability();
      }, 130);
    });
  }

  function applyDeferredFixes() {
    if (deferredDone) return;
    deferredDone = true;

    var doc = document;
    var h1El = doc.querySelector("h1");
    var pageTitleText = (h1El && h1El.textContent.trim()) ? h1El.textContent.trim() : "منتج العرب الماسي";

    var qtySelect = doc.getElementById("product-quantity");
    if (qtySelect && !qtySelect.getAttribute("aria-label") && !qtySelect.getAttribute("aria-labelledby")) {
      qtySelect.setAttribute("aria-label", "الكمية");
    }

    var allSelects = doc.querySelectorAll("select:not([aria-label]):not([aria-labelledby])");
    for (var sl = 0; sl < allSelects.length; sl++) {
      var sel = allSelects[sl];
      var selId = sel.getAttribute("id");
      if (selId && doc.querySelector('label[for="' + selId + '"]')) continue;
      var group = sel.closest ? sel.closest(".form-group") : null;
      var nearLabel = group ? group.querySelector("label, h4, .product-title") : null;
      sel.setAttribute("aria-label", (nearLabel && nearLabel.textContent.trim()) || sel.getAttribute("name") || "اختيار خيار المنتج");
    }

    var carouselImgs = doc.querySelectorAll("img.carousel-img, img[alt^='{']");
    for (var ci = 0; ci < carouselImgs.length; ci++) {
      var curAlt = carouselImgs[ci].getAttribute("alt");
      if (curAlt && curAlt.trim().charAt(0) === "{") {
        var cleaned = cleanJsonAlt(curAlt);
        if (cleaned) carouselImgs[ci].setAttribute("alt", cleaned);
      }
    }

    var galleryLinks = doc.querySelectorAll("a.image-link");
    for (var gl = 0; gl < galleryLinks.length; gl++) {
      var gLink = galleryLinks[gl];
      var gImg = gLink.querySelector("img");
      var gHref = gLink.getAttribute("href");
      if (!gHref || gHref === "#menu-back") gLink.setAttribute("href", "#product-image-" + (gl + 1));
      var imgAlt = gImg ? cleanJsonAlt(gImg.getAttribute("alt") || "") : "";
      gLink.setAttribute("aria-label", imgAlt || ("عرض صورة " + pageTitleText + " (" + (gl + 1) + ")"));
    }

    var thumbLinks = doc.querySelectorAll("a.thumb-image-a");
    for (var tl = 0; tl < thumbLinks.length; tl++) {
      var tLink = thumbLinks[tl];
      var idx = tLink.getAttribute("data-index");
      var num = idx !== null ? (parseInt(idx, 10) + 1) : (tl + 1);
      var tHref = tLink.getAttribute("href");
      if (!tHref || tHref === "#menu-back") tLink.setAttribute("href", "#product-thumb-" + num);
      tLink.setAttribute("aria-label", "عرض الصورة رقم " + num + " لمنتج " + pageTitleText);
      var tImg = tLink.querySelector("img");
      if (tImg && (!tImg.getAttribute("alt") || !tImg.getAttribute("alt").trim())) {
        tImg.setAttribute("alt", pageTitleText + " — صورة مصغرة " + num);
      }
    }

    var slideBack = doc.querySelectorAll("a.slide-menu__backlink, a.slide-menu__control");
    for (var sb = 0; sb < slideBack.length; sb++) {
      if (!slideBack[sb].getAttribute("href")) slideBack[sb].setAttribute("href", "#menu-back");
      if (!slideBack[sb].textContent.trim() && !slideBack[sb].getAttribute("aria-label")) {
        slideBack[sb].setAttribute("aria-label", "رجوع للقائمة السابقة");
      }
    }

    var otherNoHref = doc.querySelectorAll("a:not([href]):not(.image-link):not(.thumb-image-a)");
    for (var onh = 0; onh < otherNoHref.length; onh++) {
      otherNoHref[onh].setAttribute("href", "#am-main-content");
      if (!otherNoHref[onh].textContent.trim() && !otherNoHref[onh].getAttribute("aria-label")) {
        otherNoHref[onh].setAttribute("aria-label", "رابط متجر العرب الماسي");
      }
    }

    var wishlist = doc.querySelectorAll(".add-to-wishlist a, a.icon-heart-mask");
    for (var w = 0; w < wishlist.length; w++) {
      if (!wishlist[w].getAttribute("aria-label")) wishlist[w].setAttribute("aria-label", "إضافة إلى المفضلة");
    }

    var sliders = doc.querySelectorAll(".slider-item a.d-flex, .box-1-1 .content a.d-flex:not(.thumb-image-a)");
    for (var s = 0; s < sliders.length; s++) {
      if (!sliders[s].textContent.trim() && !sliders[s].getAttribute("aria-label")) {
        sliders[s].setAttribute("aria-label", "عرض عروض العرب الماسي " + (s + 1));
      }
    }

    var cards = doc.querySelectorAll(".product-item");
    for (var c = 0; c < cards.length; c++) {
      var cardTitle = cards[c].querySelector(".product-title, .product-card-title, h2, h3");
      var label = "تصفح " + (cardTitle ? cardTitle.textContent.trim() : "منتج العرب الماسي");
      var links = cards[c].querySelectorAll("a");
      for (var k = 0; k < links.length; k++) {
        if (!links[k].textContent.trim() && !links[k].getAttribute("aria-label")) {
          links[k].setAttribute("aria-label", label);
        }
      }
    }

    var dots = doc.querySelectorAll("button.aigc-testimonials__dot, [data-dot]");
    for (var d = 0; d < dots.length; d++) {
      if (!dots[d].getAttribute("aria-label")) dots[d].setAttribute("aria-label", "عرض رأي العميل " + (d + 1));
    }

    var footerLinks = doc.querySelectorAll("footer a, .footer-about-us-links-div a, .logistics-pay-icons a");
    for (var f = 0; f < footerLinks.length; f++) {
      if (!footerLinks[f].textContent.trim() && !footerLinks[f].getAttribute("aria-label")) {
        footerLinks[f].setAttribute("aria-label", "رابط متجر العرب الماسي");
      }
    }

    var imgs = doc.querySelectorAll("img[src]:not([src=''])");
    for (var m = 0; m < imgs.length; m++) {
      if (!imgs[m].classList.contains("slider-image-0") && !imgs[m].getAttribute("decoding")) {
        imgs[m].setAttribute("decoding", "async");
      }
      if (!imgs[m].getAttribute("alt") || !imgs[m].getAttribute("alt").trim()) {
        imgs[m].setAttribute("alt", "العرب الماسي للمستلزمات الرجالية");
      }
    }
  }

  function injectGeoSchema() {
    var doc = document;
    if (!doc.head || doc.getElementById("am-geo-schema")) return;

    var schemaData = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "ClothingStore",
          "@id": "https://alarabalmasi.com/#store",
          "parentOrganization": { "@id": "https://alarabalmasi.com/#organization" },
          "name": "العرب الماسي | Al Arab Al Masi",
          "legalName": "مؤسسة العرب الماسي للتجارة",
          "alternateName": ["مؤسسة العرب الماسي للتجارة"],
          "url": "https://alarabalmasi.com/",
          "telephone": "+966539939570",
          "email": "alarabmsa1@gmail.com",
          "priceRange": "SAR 13 - SAR 560",
          "currenciesAccepted": "SAR",
          "paymentAccepted": "Mada, Visa, MasterCard, Apple Pay, Tamara",
          "taxID": "312669206500003",
          "brand": [{ "@type": "Brand", "name": "ثوب العرب" }],
          "identifier": [
            { "@type": "PropertyValue", "propertyID": "Saudi Unified National Number", "value": "7015089399" },
            { "@type": "PropertyValue", "propertyID": "Saudi Commercial Registration", "value": "4030113177" },
            { "@type": "PropertyValue", "propertyID": "Saudi Business Center E-Commerce Certificate", "value": "0000341910", "url": "https://eauthenticate.saudibusiness.gov.sa/certificate-details/0000341910" },
            { "@type": "PropertyValue", "propertyID": "Registered Trademark (Class 25)", "value": "TM-01-00-34943-26" }
          ],
          "sameAs": [
            "https://www.instagram.com/Alarabalmasi",
            "https://twitter.com/alarabalmasi",
            "https://www.snapchat.com/add/Alarabalmasi",
            "https://www.tiktok.com/@alarabalmasi",
            "https://eauthenticate.saudibusiness.gov.sa/certificate-details/0000341910"
          ],
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "شارع وهيب بن عمير، حي السامر، أمام قاعة الرفيدي",
            "addressLocality": "جدة",
            "addressRegion": "مكة المكرمة",
            "postalCode": "23462",
            "addressCountry": "SA"
          },
          "hasMerchantReturnPolicy": {
            "@type": "MerchantReturnPolicy",
            "@id": "https://alarabalmasi.com/#return-policy",
            "applicableCountry": "SA",
            "returnPolicyCategory": "https://schema.org/MerchantReturnFiniteReturnWindow",
            "merchantReturnDays": 10,
            "returnMethod": ["https://schema.org/ReturnByMail", "https://schema.org/ReturnInStore"],
            "returnFees": "https://schema.org/FreeReturn",
            "refundType": "https://schema.org/FullRefund",
            "itemCondition": "https://schema.org/NewCondition",
            "merchantReturnLink": "https://alarabalmasi.com/pages/refund-exchange-policy"
          },
          "department": [
            {
              "@type": "MensClothingStore",
              "@id": "https://alarabalmasi.com/#branch-alsalem-samer",
              "name": "مركز السالم للمستلزمات الرجالية — حي السامر",
              "url": "https://alarabalmasi.com/pages/alsalem-menswear-jeddah",
              "telephone": "+966539939530",
              "priceRange": "SAR 13 - SAR 560",
              "address": { "@type": "PostalAddress", "streetAddress": "شارع وهيب بن عمير، حي السامر، أمام قاعة الرفيدي", "addressLocality": "جدة", "addressRegion": "مكة المكرمة", "postalCode": "23462", "addressCountry": "SA" },
              "geo": { "@type": "GeoCoordinates", "latitude": 21.5893124, "longitude": 39.2376561 },
              "hasMap": "https://www.google.com/maps/place/21.5893124,39.2376561",
              "openingHoursSpecification": [
                { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Sunday", "Monday"], "opens": "09:30", "closes": "15:30" },
                { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Sunday", "Monday", "Tuesday"], "opens": "16:00", "closes": "23:59" },
                { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Tuesday"], "opens": "09:30", "closes": "15:00" },
                { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Wednesday", "Thursday", "Saturday"], "opens": "09:30", "closes": "23:59" },
                { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Friday"], "opens": "16:00", "closes": "23:59" }
              ]
            },
            {
              "@type": "MensClothingStore",
              "@id": "https://alarabalmasi.com/#branch-aldaffah-samer",
              "name": "مركز الدفة للمستلزمات الرجالية — حي السامر",
              "url": "https://alarabalmasi.com/pages/aldaffah-al-samer-jeddah",
              "telephone": "+966561560303",
              "priceRange": "SAR 13 - SAR 560",
              "address": { "@type": "PostalAddress", "streetAddress": "شارع وهيب بن عمير، حي السامر، بجوار بنك البلاد", "addressLocality": "جدة", "addressRegion": "مكة المكرمة", "addressCountry": "SA" },
              "geo": { "@type": "GeoCoordinates", "latitude": 21.5911511, "longitude": 39.2365084 },
              "hasMap": "https://www.google.com/maps/place/21.5911511,39.2365084",
              "openingHoursSpecification": [
                { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"], "opens": "10:00", "closes": "14:00" },
                { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"], "opens": "16:00", "closes": "23:59" },
                { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Saturday"], "opens": "10:00", "closes": "14:00" },
                { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Friday", "Saturday"], "opens": "15:30", "closes": "23:59" }
              ]
            },
            {
              "@type": "MensClothingStore",
              "@id": "https://alarabalmasi.com/#branch-aldaffah-marjan",
              "name": "مركز الدفة للمستلزمات الرجالية — سوق المرجان",
              "url": "https://alarabalmasi.com/pages/aldaffah-al-safa-marjan-jeddah",
              "telephone": "+966558977126",
              "priceRange": "SAR 13 - SAR 560",
              "address": { "@type": "PostalAddress", "streetAddress": "حي الصفا، سوق المرجان، بوابة 2، محل رقم 205", "addressLocality": "جدة", "addressRegion": "مكة المكرمة", "addressCountry": "SA" },
              "geo": { "@type": "GeoCoordinates", "latitude": 21.5802312, "longitude": 39.2233659 },
              "hasMap": "https://www.google.com/maps/place/21.5802312,39.2233659",
              "openingHoursSpecification": [
                { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Sunday", "Monday", "Tuesday"], "opens": "10:00", "closes": "12:30" },
                { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Sunday", "Monday", "Tuesday"], "opens": "16:00", "closes": "23:59" },
                { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Wednesday", "Thursday", "Saturday"], "opens": "10:00", "closes": "23:59" },
                { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Friday", "Saturday"], "opens": "15:30", "closes": "23:59" }
              ]
            }
          ]
        }
      ]
    };

    var script = doc.createElement("script");
    script.id = "am-geo-schema";
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(schemaData);
    doc.head.appendChild(script);
  }

  function injectWhatsAppButton() {
    var doc = document;
    var body = doc.body;
    if (!body || doc.getElementById("am-wa-float")) return;

    var pageH1 = doc.querySelector("h1");
    var isProductPage = window.location.pathname.indexOf("/products/") !== -1;
    var msg = (isProductPage && pageH1 && pageH1.textContent.trim())
      ? "السلام عليكم، أستفسر عن منتج (" + pageH1.textContent.trim() + ") والمقاس المناسب لي:\n" + window.location.href
      : "السلام عليكم، أستفسر من متجر العرب الماسي بخصوص المقاسات والمنتجات:";

    var wa = doc.createElement("a");
    wa.id = "am-wa-float";
    wa.className = "am-wa-float";
    wa.href = "https://wa.me/966539939570?text=" + encodeURIComponent(msg);
    wa.target = "_blank";
    wa.rel = "noopener noreferrer";
    wa.setAttribute("aria-label", "تواصل معنا عبر واتساب خدمة العملاء");
    wa.innerHTML = '<svg viewBox="0 0 32 32" width="28" height="28" fill="#ffffff" aria-hidden="true" focusable="false"><path d="M16.004 3.2c-7.07 0-12.8 5.73-12.8 12.8 0 2.257.59 4.46 1.71 6.404L3.2 28.8l6.56-1.693a12.74 12.74 0 0 0 6.244 1.63h.005c7.068 0 12.795-5.73 12.795-12.8 0-3.42-1.332-6.636-3.75-9.054A12.71 12.71 0 0 0 16.004 3.2zm0 23.38h-.004a10.6 10.6 0 0 1-5.404-1.48l-.388-.23-3.892 1.005 1.038-3.794-.252-.402a10.57 10.57 0 0 1-1.626-5.675c0-5.86 4.768-10.628 10.632-10.628 2.84 0 5.508 1.106 7.515 3.115a10.56 10.56 0 0 1 3.113 7.517c0 5.862-4.77 10.632-10.632 10.632zm5.83-7.96c-.32-.16-1.89-.933-2.183-1.04-.293-.106-.506-.16-.72.16-.213.32-.826 1.04-1.012 1.253-.186.213-.373.24-.693.08-.32-.16-1.35-.498-2.572-1.587-.95-.848-1.592-1.896-1.778-2.216-.187-.32-.02-.493.14-.652.144-.143.32-.373.48-.56.16-.186.213-.32.32-.533.106-.213.053-.4-.027-.56-.08-.16-.72-1.733-.986-2.373-.26-.624-.525-.54-.72-.55h-.613c-.213 0-.56.08-.853.4-.293.32-1.12 1.093-1.12 2.666s1.146 3.093 1.306 3.306c.16.213 2.256 3.445 5.465 4.83.764.33 1.36.527 1.825.674.767.244 1.465.21 2.017.127.615-.092 1.89-.773 2.157-1.52.266-.746.266-1.386.186-1.52-.08-.133-.293-.213-.613-.373z"/></svg>';
    body.appendChild(wa);
  }

  function runInit() {
    applyCriticalFixes();
    initProductVariantHelper();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", runInit, { once: true });
  } else {
    runInit();
  }

  window.addEventListener("load", function () {
    scheduleIdle(function () {
      applyDeferredFixes();
      injectGeoSchema();
      injectWhatsAppButton();
    }, 900);
  }, { once: true });
}());

/* AM-PRODUCT-READ-MORE v1.0 — begin; only product detail description */
(() => {
  'use strict';
  const STYLE_ID = 'am-product-read-more-v1-style';
  const init = () => {
    if (!/(?:^|\/)products\/[^/]+\/?$/.test(location.pathname)) return;
    const section = document.getElementById('product-description');
    const content = section && section.querySelector(':scope > .description-text-clear');
    if (!content || content.hasAttribute('data-am-rm-ready')) return;
    // A real button and a scoped style; the existing HTML is never replaced.
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = `
#product-description > .description-text-clear[data-am-rm-collapsed="1"] {
  max-height: 300px !important;
  overflow: hidden !important;
  overflow: clip !important;
}
#product-description > button[data-am-product-read-more] {
  appearance: none; -webkit-appearance: none;
  display: inline-flex !important; align-items: center; justify-content: center;
  gap: 10px; min-height: 44px; max-width: 100%;
  padding: 10px 20px; margin-block: 12px 8px;
  background: #142D27 !important; color: #FFFFFF !important;
  border: 1px solid #142D27 !important; border-radius: 8px;
  font: inherit; font-weight: 700; line-height: 1.5; cursor: pointer;
}
#product-description > button[data-am-product-read-more][hidden] {display: none !important;}
#product-description > button[data-am-product-read-more]:focus-visible {
  outline: 3px solid #B2873F !important; outline-offset: 3px;
}
#product-description > button[data-am-product-read-more] > span[aria-hidden="true"] {
  display:inline-block; width:9px; height:9px;
  border-inline-end:2px solid currentColor; border-block-end:2px solid currentColor;
  transform:rotate(45deg); margin-block-start:-4px;
}
#product-description > button[data-am-product-read-more][aria-expanded="true"] > span[aria-hidden="true"] {
  transform:rotate(225deg); margin-block-start:4px;
}
@media (max-width:767px) {
  #product-description > .description-text-clear[data-am-rm-collapsed="1"] {max-height:220px !important;}
  #product-description > button[data-am-product-read-more] {padding-inline:18px;}
}`;
    if (!document.getElementById(STYLE_ID)) document.head.appendChild(style);
    content.setAttribute('data-am-rm-ready','1');
    const mobile = window.matchMedia('(max-width:767px)');
    const english = /^en(?:-|$)/i.test(document.documentElement.lang || '');
    const more = english ? 'Read more' : 'اقرأ المزيد';
    const less = english ? 'Read less' : 'عرض أقل';
    let button, label, expanded = location.hash === '#product-description';
    let scheduled = false;
    const sync = () => {
      if (!button) return;
      const long = content.scrollHeight > (mobile.matches ? 220 : 300) + 48;
      button.hidden = !long;
      if (long && !expanded) content.setAttribute('data-am-rm-collapsed','1');
      else content.removeAttribute('data-am-rm-collapsed');
      button.setAttribute('aria-expanded', String(!long || expanded));
      label.textContent = expanded ? less : more;
    };
    const setExpanded = (value) => {
      expanded = value;
      sync();
    };
    const makeButton = () => {
      if (button) return;
      if (!content.id) {
        let id = 'am-product-description-content', n = 1;
        while (document.getElementById(id)) id = 'am-product-description-content-' + n++;
        content.id = id;
      }
      button = document.createElement('button');
      button.type = 'button';
      button.setAttribute('data-am-product-read-more','1');
      button.setAttribute('aria-controls',content.id);
      label = document.createElement('span');
      const chevron = document.createElement('span');
      chevron.setAttribute('aria-hidden','true');
      button.append(label,chevron);
      content.insertAdjacentElement('afterend',button);
      button.addEventListener('click',() => {
        setExpanded(!expanded);
        if (!expanded && (button.getBoundingClientRect().top < 0 || button.getBoundingClientRect().bottom > innerHeight)) {
          button.scrollIntoView({block:'nearest',behavior:'auto'});
        }
      });
    };
    const refresh = () => {
      scheduled = false;
      if (!section.isConnected || !content.isConnected) return;
      if (content.scrollHeight > (mobile.matches ? 220 : 300) + 48) makeButton();
      sync();
    };
    const schedule = () => {
      if (scheduled) return;
      scheduled = true;
      requestAnimationFrame(refresh);
    };
    // Expand before a clipped focus target can become inaccessible.
    content.addEventListener('focusin', (event) => {
      if (content.getAttribute('data-am-rm-collapsed') !== '1' || !(event.target instanceof Element)) return;
      const r = event.target.getBoundingClientRect(), c = content.getBoundingClientRect();
      if (r.bottom > c.bottom + 1 || r.top < c.top - 1) setExpanded(true);
    });
    const originalLink = document.getElementById('product-description-a');
    if (originalLink) originalLink.addEventListener('click',() => {setExpanded(true);});
    window.addEventListener('resize',schedule,{passive:true});
    if (document.readyState !== 'complete') window.addEventListener('load',schedule,{once:true});
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(schedule).catch(()=>{});
    // Monitor only the description's size, never the full DOM.
    if ('ResizeObserver' in window) {
      const observer = new ResizeObserver(schedule);
      observer.observe(content);
    }
    refresh();
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',init,{once:true});
  else init();
})();
/* AM-PRODUCT-READ-MORE v1.0 — end */

/* AM-PRODUCT-REVIEWS-FOLD v1.0 — begin */
(() => {
  'use strict';
  const init = () => {
    if (!/(?:^|\/)products\/[^/]+\/?$/.test(location.pathname)) return;
    const sections = Array.from(document.querySelectorAll('section.review-details'));
    const lists = sections.flatMap(section => Array.from(section.querySelectorAll('.comment-section')).filter(list => list.closest('section.review-details') === section));
    if (lists.length !== 1) return;
    const list = lists[0];
    if (list.hasAttribute('data-am-reviews-ready') || !list.querySelector('.card-review')) return;
    const styleId = 'am-product-reviews-fold-v1-style';
    if (!document.getElementById(styleId)) {
      const style = document.createElement('style');
      style.id = styleId;
      style.textContent = `
section.review-details .comment-section[data-am-reviews-folded="1"] {display:none !important;}
section.review-details button[data-am-reviews-toggle] {
  appearance:none; -webkit-appearance:none; display:inline-flex !important;
  align-items:center; justify-content:center; gap:10px; min-height:44px;
  max-width:100%; padding:10px 20px; margin-block:12px 8px;
  background:#142D27 !important; color:#FFFFFF !important;
  border:1px solid #142D27 !important; border-radius:8px;
  font:inherit; font-weight:700; line-height:1.5; cursor:pointer;
}
section.review-details button[data-am-reviews-toggle]:focus-visible {outline:3px solid #B2873F !important; outline-offset:3px;}
section.review-details button[data-am-reviews-toggle] > span[aria-hidden="true"] {
  display:inline-block; width:9px; height:9px; border-inline-end:2px solid currentColor;
  border-block-end:2px solid currentColor; transform:rotate(45deg); margin-block-start:-4px;
}
section.review-details button[data-am-reviews-toggle][aria-expanded="true"] > span[aria-hidden="true"] {transform:rotate(225deg); margin-block-start:4px;}
`;
      document.head.appendChild(style);
    }
    if (!list.id) {
      let id = 'am-product-review-list', n = 1;
      while (document.getElementById(id)) id = 'am-product-review-list-' + n++;
      list.id = id;
    }
    const english = /^en(?:-|$)/i.test(document.documentElement.lang || '');
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('data-am-reviews-toggle','1');
    button.setAttribute('aria-controls',list.id);
    const label = document.createElement('span');
    const arrow = document.createElement('span');
    arrow.setAttribute('aria-hidden','true');
    button.append(label,arrow);
    let expanded = false;
    const setExpanded = value => {
      expanded = value;
      if (value) list.removeAttribute('data-am-reviews-folded');
      else list.setAttribute('data-am-reviews-folded','1');
      button.setAttribute('aria-expanded', String(value));
      label.textContent = english ? (value ? 'Hide customer reviews' : 'Show customer reviews') : (value ? 'إخفاء تعليقات العملاء' : 'عرض تعليقات العملاء');
    };
    button.addEventListener('click', () => setExpanded(!expanded));
    list.insertAdjacentElement('beforebegin',button);
    list.setAttribute('data-am-reviews-ready','1');
    setExpanded(false);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',init,{once:true});
  else init();
})();
/* AM-PRODUCT-REVIEWS-FOLD v1.0 — end */

/* AM-SOFT-RECOVERY v1.0 — begin (2026-12-04) */
(function () {
  'use strict';
  if (location.hostname !== 'alarabalmasi.com' || window.__amSoftRecoveryV1) return;
  window.__amSoftRecoveryV1 = true;

  function ready(fn) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', fn, { once: true });
    } else fn();
  }

  ready(function () {
    if (/^\/(?:ar\/|en\/)?cart\/?$/.test(location.pathname)) {
      var cartAttempts = 0;
      (function installCartRecovery() {
        var original = window.cartProductsHtmlChanged;
        if (typeof original !== 'function') {
          if (++cartAttempts < 40) window.setTimeout(installCartRecovery, 250);
          return;
        }
        if (original.__amEmptyCartRecovery) return;
        function wrapped(html, cart) {
          var result = original.apply(this, arguments);
          // Only a successful authoritative empty-cart response may clear the UI.
          if (cart && Number(cart.products_count) === 0 &&
              Array.isArray(cart.products) && cart.products.length === 0) {
            document.querySelectorAll('.template_for_cart_products_list, .cart-totals-div')
              .forEach(function (node) { node.textContent = ''; });
            if (typeof window.setCartBadge === 'function') window.setCartBadge(0);
            document.querySelectorAll('.cart-badge').forEach(function (node) {
              node.textContent = '0';
              node.classList.add('d-none');
            });
          }
          return result;
        }
        wrapped.__amEmptyCartRecovery = true;
        window.cartProductsHtmlChanged = wrapped;
      })();
    }

    var sliders = ['blog-featured-products', 'blog-related-posts'].map(function (id) {
      return document.getElementById(id);
    }).filter(Boolean);
    if (!sliders.length) return;

    function neutralProductLinks(node) {
      if (node.id !== 'blog-featured-products') return;
      node.querySelectorAll('a.btn-product-card-select-variant[href]').forEach(function (link) {
        var url;
        try { url = new URL(link.getAttribute('href'), location.origin); } catch (e) { return; }
        if (url.origin === location.origin && /^\/(?:ar\/|en\/)?products\//.test(url.pathname)) {
          // These links navigate to product details; they do not reserve or add stock.
          link.textContent = document.documentElement.lang === 'en' ? 'Product details' : 'تفاصيل المنتج';
        }
      });
    }

    function fallback(node) {
      if (node.classList.contains('slick-initialized')) return;
      neutralProductLinks(node);
      node.classList.remove('loading');
      node.setAttribute('data-am-blog-fallback', '1');
      if (!document.getElementById('am-blog-recovery-fallback-style')) {
        var style = document.createElement('style');
        style.id = 'am-blog-recovery-fallback-style';
        style.textContent = '#blog-featured-products[data-am-blog-fallback],#blog-related-posts[data-am-blog-fallback]{display:flex!important;overflow-x:auto;gap:12px;visibility:visible;opacity:1;scroll-snap-type:x proximity}#blog-featured-products[data-am-blog-fallback]>.prod-col,#blog-related-posts[data-am-blog-fallback]>.prod-col{flex:0 0 220px;max-width:80vw;scroll-snap-align:start}';
        document.head.appendChild(style);
      }
    }

    var attempts = 0;
    function recoverSliders() {
      var jq = window.jQuery;
      if (!jq || !jq.fn || typeof jq.fn.slick !== 'function') {
        if (++attempts < 40) window.setTimeout(recoverSliders, 250);
        else sliders.forEach(fallback);
        return;
      }
      sliders.forEach(function (node) {
        var slider = jq(node);
        if (slider.hasClass('slick-initialized')) {
          node.classList.remove('loading');
          return;
        }
        neutralProductLinks(node);
        var isProduct = node.id === 'blog-featured-products';
        var count = isProduct ? 5 : 4;
        var ltr = window.appDirection === 'ltr';
        var nextIcon = ltr ? 'icon-keyboard_arrow_right' : 'icon-keyboard_arrow_left';
        var prevIcon = ltr ? 'icon-keyboard_arrow_left' : 'icon-keyboard_arrow_right';
        var next = '<button class="slick-next slick-arrow" type="button" aria-label="التالي"><span class="' + nextIcon + '"></span></button>';
        var prev = '<button class="slick-prev slick-arrow" type="button" aria-label="السابق"><span class="' + prevIcon + '"></span></button>';
        try {
          slider.slick({
            slidesToShow: count, slidesToScroll: 1, infinite: false,
            arrows: true, dots: false, rtl: !ltr, nextArrow: next, prevArrow: prev,
            responsive: [
              { breakpoint: 768, settings: { slidesToShow: isProduct ? 2.25 : 1.25, arrows: false } },
              { breakpoint: 992, settings: { slidesToShow: 3, arrows: true } }
            ]
          });
          if (slider.hasClass('slick-initialized')) node.classList.remove('loading');
        } catch (e) {
          // A partial Slick initialization must not be reinitialized or force-shown.
          if (!slider.hasClass('slick-initialized')) fallback(node);
        }
      });
    }
    recoverSliders();
  });
})();
/* AM-SOFT-RECOVERY v1.0 — end */
/* AM-MOBILE-CRO-UX v3.9 — begin (2026-12-05) */
(function () {
  'use strict';
  if (window.__amMobileCroUxV39) return;
  window.__amMobileCroUxV39 = true;

  var FREE_SHIPPING_THRESHOLD = 195;

  function ready(fn) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', fn, { once: true });
    } else {
      fn();
    }
  }

  /* 1. Suppress Gift Popover Auto-Popup until customer explicitly clicks gift trigger */
  function guardGiftPopover() {
    var cartBar = document.querySelector('.a-shopping-cart, [data-toggle="popover"]');
    if (cartBar) {
      document.addEventListener('click', function (ev) {
        if (ev.target && ev.target.closest && ev.target.closest('[src*="gift-popover-icon"], .gift-popover-trigger')) {
          document.querySelectorAll('.gift-card-popover, .popover').forEach(function (p) {
            p.classList.add('am-user-opened');
          });
        }
      }, true);
    }
  }

  /* 2. Hide WhatsApp floating button on /cart and /checkout to avoid covering promo code or payment forms */
  function guardWhatsAppCollision() {
    if (/^\/(?:ar\/|en\/)?(?:cart|checkout|auth)\b/.test(location.pathname)) {
      document.body.classList.add('am-hide-wa-float');
    }
  }

  /* 3. Rewrite internal short-ID 302 links (/categories/1325330/) to canonical 200 OK slugs + prefetch on touchstart */
  var CANONICAL_MAP = {
    '/categories/1325330': '/categories/1325330/saudi-mens-thobes',
    '/categories/1325330/1325330': '/categories/1325330/saudi-mens-thobes',
    '/categories/1325316': '/categories/1325316/shemaghs-ghutras-shawls-collection',
    '/categories/1783796': '/categories/1783796/al-bassam-shemagh',
    '/categories/1783798': '/categories/1783798/bentley-shemagh',
    '/categories/1783799': '/categories/1783799/mario-valentino-shemagh',
    '/categories/1783800': '/categories/1783800/al-taj-shemagh',
    '/categories/1387865': '/categories/1387865/mens-cotton-underwear',
    '/categories/1430686': '/categories/1430686/boys-thobes-collection',
    '/categories/1325322': '/categories/1325322/mens-watches-luxury-gift-sets',
    '/categories/1602638': '/categories/1602638/best-sellers',
    '/categories/1325332': '/categories/1325332/sadiriyat-luxury-collection',
    '/categories/1430044': '/categories/1430044/eastern-shoes',
    '/categories/1430043': '/categories/1430043/sleep-jalabiyas-emirati-shirts',
    '/categories/1798062': '/categories/1798062/%D9%85%D9%84%D8%A7%D8%A8%D8%B3-%D8%A7%D9%84%D8%A5%D8%AD%D8%B1%D8%A7%D9%85-%D9%84%D9%84%D8%B1%D8%AC%D8%A7%D9%84',
    '/pages/126951': '/pages/our-brands',
    '/pages/116548': '/pages/thob-size-guide-dalil-maqasat',
    '/pages/116549': '/pages/branches',
    '/pages/104234': '/pages/about-us',
    '/pages/116207': '/pages/faq'
  };

  function normalizeInternalLinks() {
    var prefetched = {};
    document.querySelectorAll('a[href]').forEach(function (a) {
      var raw = a.getAttribute('href') || '';
      var clean = raw.replace(/^https:\/\/alarabalmasi\.com/, '').replace(/\/+$/, '');
      if (CANONICAL_MAP[clean]) {
        a.setAttribute('href', CANONICAL_MAP[clean]);
      }
    });
    function warmUrl(ev) {
      var a = ev.target && ev.target.closest ? ev.target.closest('a[href]') : null;
      if (!a) return;
      var href = a.getAttribute('href');
      if (!href || href.charAt(0) === '#' || !/^\/(?:products|categories)\//.test(href) || prefetched[href]) return;
      prefetched[href] = true;
      var link = document.createElement('link');
      link.rel = 'prefetch';
      link.href = href;
      document.head.appendChild(link);
    }
    document.addEventListener('touchstart', warmUrl, { passive: true });
    document.addEventListener('mouseenter', warmUrl, { capture: true, passive: true });
  }

  /* 4. Inject Visible RTL Breadcrumbs on Product Pages from SSR BreadcrumbList JSON-LD */
  function injectProductBreadcrumb() {
    if (!/(?:^|\/)products\//.test(location.pathname)) return;
    if (document.querySelector('.am-breadcrumb, nav[aria-label*="breadcrumb"]')) return;
    var ldNodes = document.querySelectorAll('script[type="application/ld+json"]');
    var items = null;
    ldNodes.forEach(function (n) {
      if (items) return;
      try {
        var data = JSON.parse(n.textContent);
        if (data && data['@type'] === 'BreadcrumbList' && Array.isArray(data.itemListElement)) {
          items = data.itemListElement;
        }
      } catch (e) {}
    });
    if (!items || items.length < 2) return;
    var target = document.querySelector('section.product.products-details-page, main, .app-content .container');
    if (!target) return;
    var nav = document.createElement('nav');
    nav.className = 'am-breadcrumb';
    nav.setAttribute('aria-label', 'مسار التنقل');
    items.forEach(function (it, idx) {
      var label = it.name === 'Home' ? 'الرئيسية' : it.name;
      if (idx > 0) {
        var sep = document.createElement('span');
        sep.className = 'am-breadcrumb__sep';
        sep.textContent = '/';
        nav.appendChild(sep);
      }
      if (idx < items.length - 1 && it.item) {
        var link = document.createElement('a');
        link.href = it.item;
        link.textContent = label;
        nav.appendChild(link);
      } else {
        var cur = document.createElement('span');
        cur.className = 'am-breadcrumb__current';
        cur.textContent = label;
        nav.appendChild(cur);
      }
    });
    target.insertAdjacentElement('afterbegin', nav);
  }

  /* 5. Hide Empty 3rd Ghost Option Fallback + Hero Upgrade + Product CRO Enhancements */
  function enhanceProductExperience() {
    if (!/(?:^|\/)products\//.test(location.pathname)) return;

    // Hide empty single-item option groups (independent of :has or legacy class)
    document.querySelectorAll('#product-variants-options > .form-group').forEach(function (fg) {
      var lis = fg.querySelectorAll('ul > li');
      if (lis.length === 1 && !(lis[0].getAttribute('value') || lis[0].textContent || '').trim()) {
        fg.style.display = 'none';
      }
    });

    // Inject 195 SAR Free-Shipping Progress & Verified 3-Point Trust Strip cleanly outside flex button row
    var addBtn = document.querySelector('.btn-add-to-cart');
    var anchorBlock = addBtn ? (addBtn.closest('.d-flex, .product-buttons, .add-to-cart-container, .form-group') || addBtn.parentNode) : null;
    if (addBtn && anchorBlock && !document.querySelector('.am-shipping-nudge')) {
      var priceEl = document.querySelector('.product-formatted-price');
      var priceVal = priceEl ? parseFloat(priceEl.textContent.replace(/[^\d.]/g, '')) : 0;
      var nudge = document.createElement('div');
      nudge.className = 'am-shipping-nudge';
      if (priceVal > 0 && priceVal < FREE_SHIPPING_THRESHOLD) {
        var remaining = Math.ceil(FREE_SHIPPING_THRESHOLD - priceVal);
        var pct = Math.min(100, Math.round((priceVal / FREE_SHIPPING_THRESHOLD) * 100));
        nudge.innerHTML = '<div>شحن مجاني عند إجمالي <strong>195 ر.س</strong> (أضف منتجاً آخر بقيمة <strong>' + remaining + ' ر.س</strong> عبر ريدبوكس أو سبل)</div>' +
          '<div class="am-shipping-nudge__bar"><div class="am-shipping-nudge__fill" style="width:' + pct + '%"></div></div>';
      } else {
        nudge.innerHTML = '<div>مؤهل للشحن المجاني داخل السعودية عبر ريدبوكس وسبل (للطلبات من 195 ر.س بعد الخصم).</div>';
      }
      anchorBlock.insertAdjacentElement('afterend', nudge);

      var trust = document.createElement('div');
      trust.className = 'am-trust-strip';
      trust.innerHTML =
        '<div class="am-trust-strip__item"><span>✓</span><span>أول استبدال للمقاس أو اللون مجاني الشحن خلال 10 أيام</span></div>' +
        '<div class="am-trust-strip__item"><span>✓</span><span>إمكانية الاستلام أو الاستبدال من فرع مركز السالم — حي السامر، جدة</span></div>' +
        '<div class="am-trust-strip__item"><span>✓</span><span>دفع آمن: مدى، Apple Pay، فيزا، وتقسيط تمارا على 4 دفعات</span></div>';
      nudge.insertAdjacentElement('afterend', trust);

      // Instant confirmation banner when user clicks Add to Cart
      addBtn.addEventListener('click', function () {
        if (addBtn.disabled || addBtn.getAttribute('aria-disabled') === 'true') return;
        window.setTimeout(function () {
          var existing = document.querySelector('.am-cart-confirm');
          if (existing) existing.remove();
          var banner = document.createElement('div');
          banner.className = 'am-cart-confirm';
          banner.setAttribute('role', 'status');
          banner.innerHTML = '<span>تمت إضافة المنتج إلى السلة</span><a href="/cart">عرض السلة</a>';
          document.body.appendChild(banner);
          window.setTimeout(function () { if (banner.parentNode) banner.remove(); }, 4500);
        }, 700);
      });

      // Sticky Mobile Add-to-Cart Bar (deterministic passive scroll check)
      if (window.innerWidth <= 767 && !document.getElementById('am-sticky-atc')) {
        var bar = document.createElement('div');
        bar.id = 'am-sticky-atc';
        bar.className = 'am-sticky-atc';
        var meta = document.createElement('div');
        meta.className = 'am-sticky-atc__meta';
        var pDiv = document.createElement('div');
        pDiv.className = 'am-sticky-atc__price';
        pDiv.textContent = (priceEl ? priceEl.textContent.trim() : '') + ' ر.س';
        var sDiv = document.createElement('div');
        sDiv.className = 'am-sticky-atc__size';
        var syncSizeText = function () {
          var parts = [];
          document.querySelectorAll('#product-variants-options ul[name]').forEach(function (ul) {
            var name = (ul.getAttribute('name') || '').trim();
            var act = ul.querySelector('li.active, li.selected');
            var val = act ? (act.getAttribute('value') || act.textContent).trim() : '';
            if (name && val) parts.push(name + ': ' + val);
          });
          sDiv.textContent = parts.length ? parts.join(' | ') : 'اختر المقاس المناسب';
        };
        syncSizeText();
        document.addEventListener('click', function (ev) {
          if (ev.target && ev.target.closest && ev.target.closest('#product-variants-options')) {
            window.setTimeout(syncSizeText, 180);
          }
        });
        meta.append(pDiv, sDiv);
        var sBtn = document.createElement('button');
        sBtn.type = 'button';
        sBtn.className = 'am-sticky-atc__btn';
        sBtn.textContent = 'أضف إلى السلة';
        sBtn.addEventListener('click', function () {
          var opts = document.getElementById('product-variants-options');
          var lenActive = document.querySelector('#product-variants-options ul li.active, #product-variants-options ul li.selected');
          if (opts && !lenActive) {
            opts.scrollIntoView({ behavior: 'smooth', block: 'center' });
          } else {
            addBtn.click();
          }
        });
        bar.append(meta, sBtn);
        document.body.appendChild(bar);

        var syncStickyBar = function () {
          var rect = addBtn.getBoundingClientRect();
          var show = rect.bottom < 70;
          bar.classList.toggle('is-visible', show);
          document.body.classList.toggle('am-has-sticky-atc', show);
        };
        window.addEventListener('scroll', syncStickyBar, { passive: true });
        syncStickyBar();
      }
    }
  }

  /* 6. Upgrade Category Cards CTA label where variants are required so shoppers aren't surprised */
  function improveCategoryCardLabels() {
    document.querySelectorAll('.product-item .btn-product-card-select-variant').forEach(function (btn) {
      var txt = (btn.textContent || '').trim();
      if (txt === 'أضف إلى السلة' && btn.tagName === 'A') {
        btn.textContent = 'اختر المقاس';
      }
    });
  }

  ready(function () {
    guardGiftPopover();
    guardWhatsAppCollision();
    normalizeInternalLinks();
    injectProductBreadcrumb();
    enhanceProductExperience();
    improveCategoryCardLabels();
  });
})();
/* AM-MOBILE-CRO-UX v3.9 — end */
