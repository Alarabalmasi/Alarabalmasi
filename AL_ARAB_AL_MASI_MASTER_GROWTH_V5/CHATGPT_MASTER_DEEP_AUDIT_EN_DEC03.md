# AL ARAB AL MASI (`alarabalmasi.com`) — 60-EXPERT DEEP FORENSIC AUDIT & EXECUTION SPECIFICATION FOR CHATGPT

```yaml
document_type: "executable_technical_and_growth_specification"
target_ai_executor: "ChatGPT (o1 / o3 / GPT-4o / ChatGPT Operator)"
audit_timestamp_utc: "2026-12-03T18:10:00Z"
brand: "Al Arab Al Masi | العرب الماسي (مؤسسة العرب الماسي للتجارة)"
storefront_url: "https://alarabalmasi.com/"
platform: "Zid (Vitrin SDK v3.40.8)"
verified_live_theme:
  theme_name: "Soft"
  theme_version: "v2.65.0"
  theme_id: "f9f0914d-3c58-493b-bd83-260ed3cb4e82"
  store_theme_instance_id: "91a2bfd7-3068-49f2-a027-4c7a6e1b1639"
  static_asset_prefix: "https://static.zid.store/00e1f94e/"
  note_on_numou_theme: "User referenced 'Numou (نمو)', MUST verify in Zid Dashboard whether Numou is an unpublished draft or planned migration. Live HTML as of Dec 3, 2026 serves Soft v2.65.0."
gtm_container: "GTM-MBRWCMKS (Compiled Version: 20, DataLayer Name: gtmDataLayer)"
gmc_primary_feed: "accounts/5509619177/dataSources/10796443134 (921 primary offers)"
legal_identifiers:
  cr_number: "4030113177"
  unified_national_id: "7015089399"
  vat_tax_id: "312669206500003"
  saudi_business_center_cert: "0000341910"
  trademark: "TM-01-00-34943-26 (Class 25)"
physical_branches_jeddah:
  - name: "Al-Salem Menswear Center — Al-Samer District (Official Online Pickup & Exchange Hub)"
    whatsapp: "+966539939530"
    address: "Waheeb Bin Umayr St, Al-Samer, Opposite Al-Rufaidi Hall, Jeddah 23462"
  - name: "Al-Daffah Menswear Center — Al-Samer District"
    whatsapp: "+966561560303"
    address: "Waheeb Bin Umayr St, Al-Samer, Next to Bank Albilad, Jeddah"
  - name: "Al-Daffah Menswear Center — Al-Marjan Market (Al-Safa)"
    whatsapp: "+966558977126"
    address: "Al-Safa District, Al-Marjan Market, Gate 2, Shop 205, Jeddah"
unified_customer_service_whatsapp: "+966539939570"
```

---

## 0. SYSTEM INSTRUCTIONS FOR CHATGPT (READ BEFORE EXECUTING ANY FIX)

You are receiving a **100% live-verified forensic audit** conducted on **December 3, 2026** across:
- **174 unique storefront URLs** (`sitemap_products.xml`: 83, `sitemap_categories.xml`: 15, `sitemap_pages.xml`: 10, `sitemap_blogs.xml`: 36, plus internal navigation links).
- **Decompiled `GTM-MBRWCMKS` (Version 20, 657,958 bytes)** — all 44 tags, 10 macros, 7 predicates, and 5 rules inspected.
- **Zid Vitrin SDK (`v3.40.8`)** — `tracking.js`, `conversion-events.js`, `head-scripts-setup.js`, `zid-tags.js`.
- **Live Custom Code** — `styles.css?v=1796079699.273106` (318 lines, 7.8 KB) and `custom-scripts.js?v=1796285792.872033` (779 lines, 37.4 KB).
- **Live Support & SEO Telemetry (Dec 3, 2026)** — Zid Support Tickets (`52147403135`, `51909061238`, `51917431044`, `52111845774`, `51884295333`), Google Search Console indexing alerts, Google Merchant `AM-001` variant reconciliation, Ahrefs Site Audit on `alarabalmasi.blogspot.com`, WordPress satellite `alarabmsa19.wordpress.com`, Google Business Profile (Local Pack), and GitHub Actions (`Alarabalmasi/-`).

### Mandatory Guardrails for ChatGPT:
1. **NEVER delete or recreate Zid product variants or options** to fix feed/UI bugs. All SKUs, variant UUIDs, and POS/cashier inventory links MUST remain intact.
2. **NEVER invent discounts, free shipping rules, fabric percentages, or ratings.** Verified policies: Free shipping >= **195 SAR** (after discount) via RedBox & SPL; First size/color exchange free shipping within **10 days**; 4 installments via **Tamara** (do NOT claim Tabby unless verified active in checkout — current `custom-scripts.js` and policies confirm Tamara only).
3. **VERIFY THEME BEFORE APPLYING DOM SELECTORS:** `window.__vitrinStoreSettings.theme` currently reports `theme_name: "Soft"`, `version: "v2.65.0"`. Before deploying CSS/JS, check Zid Dashboard (`Themes / تخصيص المظهر`):
   - If staying on **Soft v2.65.0**, apply the exact Soft selectors below.
   - If publishing **Numou (نمو)**, map custom CSS/JS selectors to Numou's DOM structure first—do NOT blindly copy Soft selectors (`.box-1-1`, `#product-variants-options.product-variants-options--legacy`, `button.ic.menu`) into Numou without testing in Zid Theme Preview.
4. **Keep the 3 Jeddah branches independent** in identity, phone numbers, inventory expectations, and local campaigns. Only **Al-Salem (Al-Samer)** is the designated pickup/exchange point for online orders (after readiness confirmation).

---

## 1. P0 CRITICAL DEFECTS (REVENUE LEAKS, BROKEN ATTRIBUTION, INDEXING & FEED BLOCKERS)

### ISSUE-01 `[P0]` — Google Ads (`AW-17114107099`) Fires Conversions on Cart/Checkout Pageviews + 3 Broken Double-Domain URLs, With ZERO Real Purchase Tag in GTM
- **Expert Domains:** Paid Search / PMax, GTM Engineering, Attribution, Unit Economics.
- **Exact Location:** `GTM-MBRWCMKS` (Version 20) -> Tag `T[20]` (`tag_id: 40`, `__ccd_ads_conv_marking` for `AW-17114107099`) and Rule `R[4]` (`P[6]: ^(view_item|add_to_cart|begin_checkout|purchase)$`).
- **Forensic Evidence:**
  1. Decompiling `GTM-MBRWCMKS` reveals `T[20]` marks **6 `page_view` URL rules** as Google Ads conversions:
     - Label `VlpGCK6ksqkbENuZ0uA_` -> fires on `https://alarabalmasi.com/cart` (`page_view`!)
     - Label `ckxbCNbDlJwbENuZ0uA_` -> fires on `https://alarabalmasi.com/checkout` (`page_view`!)
     - Label `OhYTCObu8u4aENuZ0uA_` -> fires on `https://alarabalmasi.com/checkout/single-checkout` (`page_view`!)
     - Label `SR7rCMKRwKkbENuZ0uA_` -> fires on `https://alarabalmasi.com/https://alarabalmasi.com/cart/view` (**broken double-domain URL**)
     - Label `WS2BCMieqd8aENuZ0uA_` -> fires on `https://alarabalmasi.com/:https` (**broken typo URL**)
     - Label `VDW3CJ76sqkbENuZ0uA_` -> fires on `https://alarabalmasi.com/https://alarabalmasi.com/` (**broken double-domain URL**)
  2. On `R[4]` (`purchase` trigger), ONLY `T[35]` (GA4 `G-W83WXD138P`) and `T[43]` (Custom HTML for TikTok + Snap) fire. There is **NO Google Ads Purchase Conversion Tag (`__awct`)** passing dynamic `value`, `currency`, and `transaction_id`, and **NO Conversion Linker Tag (`__gclidw`)**!
- **Impact:** Google Ads Smart Bidding / Performance Max treats mere `/cart` and `/checkout` page views as Primary Conversions with zero dynamic order revenue, corrupting ROAS calculations and wasting ad budget on non-buyers.
- **Ideal Fix for ChatGPT:**
  1. In **Google Ads (`AW-17114107099`) -> Goals -> Conversions -> Summary**:
     - Delete or set to **Secondary (Observation only)** all 6 URL-based web pageview conversion actions (`VlpGCK6ksqkbENuZ0uA_`, `ckxbCNbDlJwbENuZ0uA_`, `OhYTCObu8u4aENuZ0uA_`, `SR7rCMKRwKkbENuZ0uA_`, `WS2BCMieqd8aENuZ0uA_`, `VDW3CJ76sqkbENuZ0uA_`).
  2. In **GTM (`GTM-MBRWCMKS`)**:
     - Add a **Conversion Linker** tag firing on `All Pages` (`gtm.js`).
     - Create one **Google Ads Conversion Tracking** tag for `Purchase` (Set as **Primary** in Google Ads), triggered ONLY on Custom Event `purchase`, mapping Data Layer variables (Version 2):
       - `Conversion Value`: `ecommerce.value`
       - `Transaction ID`: `ecommerce.transaction_id`
       - `Currency Code`: `ecommerce.currency`

---

### ISSUE-02 `[P0]` — Multi-GA4 Split (`G-W83WXD138P` vs `G-70MSN45X9X`) + GTM DataLayer Version 1 Bug + Open Zid Ticket `52147403135` (Missing GA4 Purchases)
- **Expert Domains:** Analytics Engineering, GTM, Zid SDK (`tracking.js`).
- **Exact Location:**
  - `GTM-MBRWCMKS` Tags `T[30]` (`G-70MSN45X9X`), `T[31]` (`G-W83WXD138P`), `T[35]` (`__gaawe` ecommerce override -> `G-W83WXD138P` only), `M[9]` (`vtp_name: "ecommerce"`, `vtp_dataLayerVersion: 1`).
  - Storefront inline `<script>` (`Script[11]` & `Script[12]`): GTM is initialized on custom array `window.gtmDataLayer` (`&l=gtmDataLayer`), while Zid's `tracking.js` executes:
    ```js
    window.gtmDataLayer && window.merchantGTM && window.gtmDataLayer.push({ event: "purchase", ...T });
    ```
  - Open Zid Support Ticket **`52147403135`** (Zid requested merchant verification on Dec 3, 2026 at 17:46 +0300 regarding Orders `502913674` and `502907257`).
- **Forensic Evidence:**
  1. `GTM-MBRWCMKS` loads **two separate GA4 Google Tags** (`G-70MSN45X9X` in `T[30]`/`T[38]` and `G-W83WXD138P` in `T[31]`/`T[37]`), while historical audits also noted `G-QMKCHGQ3W9`.
  2. **CRITICAL:** Ecommerce event tag `T[35]` (`view_item|add_to_cart|begin_checkout|purchase`) sends ecommerce data **exclusively to `G-W83WXD138P`**. Property `G-70MSN45X9X` receives `page_view` hits ONLY and **zero `purchase` events** from GTM! If the merchant checks `G-70MSN45X9X`, orders appear missing.
  3. Variable `M[9]` (`ecommerce`, used by `T[43]` for TikTok & Snap `Purchase`) is set to **`dataLayerVersion: 1`** instead of **Version 2**, risking stale/unmerged object reads.
  4. `gtm.js` has bloated to **658 KB** because two Google Tags + Google Ads + Custom HTML load simultaneously; mobile ad-blockers, Safari ITP, or fast tab closure after Tamara/Apple Pay redirect drop client-side hits.
  5. **PostHog (`744869`)** is completely absent (`0` occurrences in HTML and `GTM-MBRWCMKS`).
- **Ideal Fix for ChatGPT:**
  1. Confirm the **single canonical GA4 Measurement ID** (e.g., `G-W83WXD138P`) connected to Google Ads & Search Console, and **remove/pause `G-70MSN45X9X`** (`T[26], T[29], T[30], T[38], T[41]`) from `GTM-MBRWCMKS`.
  2. Upgrade Macro `M[9]` (`ecommerce`) in GTM from **Data Layer Version 1 -> Version 2**, and add explicit `ecommerce.transaction_id` deduplication parameter to GA4 `purchase` event if needed.
  3. Deploy **PostHog (`744869`)** snippet (deferred on idle or via GTM) if product analytics/session replay is still desired.
  4. Run a test order in **GTM Preview + GA4 DebugView** (attaching `?gtm_debug=1`) and reply to Zid Ticket **`52147403135`** using the ready response in Section 5 below.

---

### ISSUE-03 `[P0]` — Sitewide Internal Navigation Uses `HTTP 302` Temporary Redirects (`15` Category/Page Links) -> Causes GSC "Duplicate, Google Chose Different Canonical" Alert
- **Expert Domains:** Technical SEO, Crawl Budget, Information Architecture.
- **Exact Location:** Main navigation menu, footer, and internal links across **all 139+ storefront pages**, plus Google Search Console indexing alert (`[WNC-20237597]`).
- **Forensic Evidence:**
  Crawling all internal links from `https://alarabalmasi.com/` proves the header/drawer menu links to ID-only URLs that return **`HTTP 302` (Temporary Redirect)** instead of `200 OK` canonical slug URLs:
  - `/categories/1325330/` -> `302` -> `/categories/1325330/saudi-mens-thobes`
  - `/categories/1325330/1325330` -> `302` -> `/categories/1325330/saudi-mens-thobes` (**broken double-ID link!**)
  - `/categories/1325316/` -> `302` -> `/categories/1325316/shemaghs-ghutras-shawls-collection`
  - `/categories/1783796/` -> `302` -> `/categories/1783796/al-bassam-shemagh`
  - `/categories/1783798/` -> `302` -> `/categories/1783798/bentley-shemagh`
  - `/categories/1783799/` -> `302` -> `/categories/1783799/mario-valentino-shemagh`
  - `/categories/1783800/` -> `302` -> `/categories/1783800/al-taj-shemagh`
  - `/categories/1387865/` -> `302` -> `/categories/1387865/mens-cotton-underwear`
  - `/categories/1430686/` -> `302` -> `/categories/1430686/boys-thobes-collection`
  - `/categories/1325322/` -> `302` -> `/categories/1325322/mens-watches-luxury-gift-sets`
  - `/categories/1602638/` -> `302` -> `/categories/1602638/best-sellers`
  - `/categories/1325332/` -> `302` -> `/categories/1325332/sadiriyat-luxury-collection`
  - `/categories/1430044/` -> `302` -> `/categories/1430044/eastern-shoes`
  - `/categories/1430043/` -> `302` -> `/categories/1430043/sleep-jalabiyas-emirati-shirts`
  - `/categories/1798062/` -> `302` -> `/categories/1798062/ملابس-الإحرام-للرجال`
  - `/pages/126951` -> `302` -> `/pages/our-brands`
  - Furthermore, `/products` and `/products/` (trailing slash) and `/categories` and `/categories/` both return `200 OK` with identical titles and meta descriptions.
- **Impact:** Because `302` tells Google "keep indexing the old short URL temporarily" while `<link rel="canonical">` points to the full slug URL, Google Search Console explicitly flagged `alarabalmasi.com` for **"Duplicate, Google chose different canonical than user"**, splitting link equity and wasting mobile latency (`140ms–640ms` extra redirect hop per tap!).
- **Ideal Fix for ChatGPT:**
  1. In **Zid Dashboard -> Online Store -> Navigation Menus (قوائم المتجر الرئيسية والفوتر)** and homepage banner links: replace all 16 short ID links (`/categories/1325330/`, `/pages/126951`, `/categories/1325330/1325330`) with their exact **`200 OK` canonical full-slug URLs** listed above.
  2. Add a lightweight DOM link normalizer in `custom-scripts.js` (as an immediate fallback) rewriting any remaining `a[href*="/categories/"]` short ID hrefs on click/idle so mobile users never suffer a `302` round-trip.

---

### ISSUE-04 `[P0]` — `301` Redirect Inside `sitemap_products.xml` + Unredirected Legacy `404` Product URL
- **Expert Domains:** Technical SEO, Sitemap Hygiene.
- **Exact Locations:**
  1. In `https://alarabalmasi.com/sitemap_products.xml` (83 URLs):
     `https://alarabalmasi.com/products/%D8%BA%D8%AA%D8%B1%D8%A9-%D8%A8%D8%B1%D9%88%D8%AC%D9%8A%D8%A9-%D8%B4%D8%AA%D9%88%D9%8A%D8%A9-%D8%A8%D9%8A%D8%AC-%D9%85%D8%B7%D8%B1%D8%B2%D8%A9-%D8%B1%D8%AC%D8%A7%D9%84%D9%8A-%D8%AA%D8%B7%D8%B1%D9%8A%D8%B2-4` -> returns **`HTTP 301`** -> `/products/brogeh-winter-beige-embroidered`.
  2. Legacy indexed product URL (removed from sitemap, but still **`HTTP 404`** when visited from Google/external links, triggering GSC `404` alert):
     `https://alarabalmasi.com/products/%D9%85%D8%B4%D9%84%D8%AD-%D8%A7%D9%88-%D8%B3%D8%AF%D9%8A%D8%B1%D9%8A-%D9%85%D8%B7%D8%B1%D8%B2-%D8%AE%D8%A7%D9%85` / `https://alarabalmasi.com/products/%D9%85%D8%B4%D9%84%D8%AD-%D8%A7%D9%88-%D8%B3%D8%AF%D9%8A%D8%B1%D9%8A-%D9%85%D8%B7%D8%B1%D8%B2-%D8%AE%D8%A7%D8%B5` (`مشلح-او-سديري-مطرز-خاص` -> confirmed `HTTP 404` on Dec 3).
- **Ideal Fix for ChatGPT:**
  1. In **Zid Dashboard -> Marketing/SEO -> URL Redirects (إعادة التوجيه 301)**: create a permanent `301` redirect from `/products/مشلح-او-سديري-مطرز-خاص` (and URL-encoded equivalent) to `/categories/1325332/sadiriyat-luxury-collection`.
  2. Re-save product `brogeh-winter-beige-embroidered` in Zid so Zid regenerates `sitemap_products.xml` with the new English slug instead of the old `301` Arabic URL, then resubmit `sitemap.xml` in GSC.

---

### ISSUE-05 `[P0]` — Google Merchant Center (`10796443134`) Missing/Truncated `size` Across `334` Variants (`11` Products)
- **Expert Domains:** Google Shopping / PMax Feed Engineering, Zid Catalog Integration.
- **Exact Location:** GMC Primary Feed `accounts/5509619177/dataSources/10796443134` (921 items) & Active Zid Support Tickets **`51909061238`** and **`51917431044`** (escalated by Zid agent Abdullah on Dec 3, 2026 at 13:45 UTC).
- **Forensic Evidence (from `AM001_reconciliation_20261201`):**
  - **186 Men's Thobe variants** export ONLY Length without Width (e.g., `Google size = "57"` instead of `"57 / M"` for `ثوب العرب رجالي كحلي قلاب سادة بسحاب مخفي - M - 57`).
  - **145 Boys' Thobe variants** export blank `size`.
  - **3 Shemagh parent/variant offers** (e.g., `5e3542fb-116e-4922-b656-c30228d26030`, `937fef98-393c-408f-807e-17bd48b2d9bb`) export blank `size` and trailing `-` in title.
- **Ideal Fix for ChatGPT:**
  1. **Do NOT touch Zid variant IDs or SKUs.**
  2. If Zid's backend engineering does not patch multi-attribute XML size concatenation (`الطول + العرض`) within 48 hours on Ticket `51909061238`, apply **Google Merchant Center Attribute Rules (قواعد السمات) or a Verified Supplemental Feed** keyed strictly on verified `id` (matching the 921 primary feed IDs) to populate `[size]` from the verified title/attributes (e.g., extracting `57 / M` when title ends with `- M - 57`), and exclude non-purchasable parent shell rows if any exist.

---

## 2. P1 HIGH-IMPACT MOBILE UI/UX, SPEED, CRO & STOREFRONT DEFECTS (84% MOBILE TRAFFIC)

### ISSUE-06 `[P1]` — Extreme Mobile HTML Payload (`846 KB – 1,282 KB`) & Slow Uncached Origin TTFB (`1.4s – 8.8s`) Across `25` Product Pages
- **Expert Domains:** Mobile Performance (Core Web Vitals), Zid Theme Engineering, Cloudflare Caching.
- **Exact Locations (Top Heavy Pages Verified Dec 3, 2026):**
  - `/products/white-thobe-plain-hidden-zipper` -> **`1,282 KB` HTML**, TTFB `4,311 ms`
  - `/products/embroidered-saudi-thobe` -> **`1,010 KB` HTML**
  - `/products/thobe-al-arab-boys-white-plain-zipper` -> **`971 KB` HTML**, TTFB `1,833 ms`
  - `/products/thobe-al-arab-boys-white-hidden-zipper` -> **`967 KB` HTML**, TTFB `1,469 ms`
  - `/products/black-thobe-qalab` -> **`952 KB` HTML**
  - `/products/thobe-alarab-sajentshar` -> **`944 KB` HTML**, TTFB `1,524 ms`
  - `/products/thobe-al-arab-navy-heavy-winter-qallab` -> **`846 KB` HTML**, **TTFB `8,813 ms`!**
- **Forensic Root Cause (Dissected Byte-by-Byte):**
  - Inside `white-thobe-plain-hidden-zipper`, `HTML without scripts` is `218 KB`, while **`Script[44]` (`window.productObj = {...}`) alone is `947 KB`** (`variants`: `567 KB` across 36 variants because all 9 gallery image objects `10 KB` are duplicated inside every single `variants[i].media` array; `related_products`: `82 KB`), plus `Script[54]` (`var productImages`) is `47 KB`!
  - Response header shows `cf-cache-status: DYNAMIC` and `cache-control: null`.
  - Additionally, in `<head>`, `icomoon.css?v=1.0.2&v2=v2.65.0` is loaded **twice** back-to-back (once `media="print" onload="this.media='all'"` and immediately again as render-blocking `<link rel="stylesheet" href="...icomoon.css">`), and `<link id="user-custom-stylesheet" data-stylesheet-url="...styles.css">` waits for JS hydration before applying custom styles!
  - ` Style[4,7,8,9,10]` repeats identical `<style>.badge-name {...}</style>` blocks inside product cards.
- **Ideal Fix for ChatGPT:**
  1. **Unassign redundant gallery images from individual variants in Zid** unless a variant actually changes color: on single-color products (like `white-thobe-plain-hidden-zipper`), attach the 9 gallery images at the **Product level** only, NOT repeated inside all 36 size variants' `media` arrays! This single catalog action cuts `window.productObj` by **~350–500 KB per page** without changing SKUs or visuals.
  2. Inject `<script src="https://instant.page/5.2.0" type="module" integrity="..." defer></script>` or a **15-line native `<link rel="prefetch">` on touchstart/viewport hover** inside `custom-scripts.js` for `.product-item a` so mobile taps pre-warm Zid's `DYNAMIC` origin before finger release, masking the `1.4s–4.3s` TTFB!
  3. Open a technical ticket with Zid (or verify in **Numou** theme) to remove duplicate `icomoon.css` and strip `variants[].media` bloat on SSR.

---

### ISSUE-07 `[P1]` — Homepage Hero LCP Selector Mismatch (`img.slider-image-0` Matches `0` Elements) + `w=400` Blurry Mobile Hero Image
- **Expert Domains:** Mobile UI, Visual Merchandising, LCP Optimization.
- **Exact Locations:**
  - `https://alarabalmasi.com/` (Homepage Hero Banner images `#4`, `#5`, `#6`)
  - `custom-scripts.js` lines `99–111` (`doc.querySelector("img.slider-image-0")`)
  - `styles.css` lines `245–250` (`body .box-1-1 .content img.slider-image-0`)
- **Forensic Evidence:**
  1. Live homepage HTML inspection shows `doc.querySelectorAll("img.slider-image-0").length === 0`! Therefore, the custom LCP & CLS code in `custom-scripts.js` and `styles.css` **never executes on the homepage hero**!
  2. Worse, look at the actual homepage banner `<img>` `src` attributes served right now:
     `src="https://img.zid.store/img/w=400,q=85,f=auto/https://media.zid.store/.../04b4b4ba-e38c-4cfe-a5b6-e69993328cd6.png"`
     - On modern Saudi mobile screens (iPhone 14/15/16 Pro = `393px × 3 DPR = 1179px` physical width), serving `w=400` without high-DPR `srcset` makes the flagship hero banner look **soft/pixelated**, hurting luxury Saudi menswear perception (`ثوب العرب`)!
     - Also, category grid images (`img.aigc-catgrid__img`) load raw `https://media.zid.store/...webp` directly instead of resizing via `https://img.zid.store/img/w=360,q=82,f=auto/...`.
- **Ideal Fix for ChatGPT:**
  1. Inspect the exact live homepage hero container selector (e.g., `img[fetchpriority="high"]`, `.main-slider img`, or Numou's hero selector) and update both `styles.css` and `custom-scripts.js` to match the real DOM element.
  2. Ensure hero `<img>` includes responsive `srcset` (`480w, 800w, 1200w`) with `sizes="100vw"`, explicit `width`/`height`, and `alt` text (currently empty on hero images `#4, #5, #6`).
  3. Route `.aigc-catgrid__img` URLs through `img.zid.store/img/w=360,q=82,f=auto/` for crisp, ultra-fast mobile rendering.

---

### ISSUE-08 `[P1]` — Missing Visible Breadcrumbs on Mobile Product Pages (`Has Breadcrumb: false` in Visible DOM)
- **Expert Domains:** Mobile UX/Navigation, Internal Linking SEO, CRO.
- **Exact Location:** All `/products/*` pages (e.g., `https://alarabalmasi.com/products/white-thobe-plain-hidden-zipper`).
- **Forensic Evidence:**
  - Product pages contain a JSON-LD `BreadcrumbList` (`Schema[1]`, where position 1 says English `"Home"` instead of `"الرئيسية"`!), **but zero visible `<nav aria-label="breadcrumb">` HTML element in the page DOM**.
  - `84%` of visitors arrive on mobile directly onto a deep product page from Google Search or Shopping. When they want to see all colors/models in `ثياب سعودية رجالية`, there is no visible 1-tap breadcrumb above the product title!
- **Ideal Fix for ChatGPT:**
  Add a clean, RTL mobile-friendly Breadcrumb injector in `custom-scripts.js` that reads the existing SSR `BreadcrumbList` JSON-LD (`Schema[1]`), translates `"Home"` -> `"الرئيسية"`, and renders a compact single-line scrollable `<nav class="am-breadcrumb" aria-label="مسار التنقل">` right above `.product-details-page` / `h1` (with `font-size: 13px`, `#142D27` links, `min-height: 36px` tap area, zero CLS).

---

### ISSUE-09 `[P1]` — Empty 3rd Ghost Option (`المقاس: [""]`) on Flagship White Thobe + Mobile Sticky CTA / WhatsApp Overlap Check
- **Expert Domains:** Mobile Product Page UX, Zid Catalog Architecture.
- **Exact Locations:**
  - `https://alarabalmasi.com/products/white-thobe-plain-hidden-zipper` (`optionsCount: 3`, empty `المقاس: [""]` alongside `الطول` and `العرض` — Zid Ticket `51884295333`).
  - `styles.css` lines `91–95` (`@supports selector(div:has(ul))`) & lines `311–317` (`.am-wa-float { bottom: 76px; inset-inline-start: 16px; }`).
- **Forensic Evidence:**
  1. `styles.css` currently hides the ghost 3rd option ONLY if the browser supports `:has()` AND matches `#product-variants-options.product-variants-options--legacy > .form-group:has(ul[name="المقاس"] > li[value=""]:only-child > span:empty)`. Older iOS WebViews or a switch to **Numou** theme (which doesn't use `.product-variants-options--legacy`) will expose the broken empty `المقاس` group again!
  2. On mobile (`max-width: 767px`), `.am-wa-float` sits at `bottom: 76px; inset-inline-start: 16px; z-index: 9990`, while there is **no sticky mobile Add-to-Cart bar** when scrolling down long product descriptions/reviews, OR on `/cart` and `/checkout` the floating WhatsApp icon can distract or overlap bottom summary bars.
- **Ideal Fix for ChatGPT:**
  1. Add a 6-line JS fallback in `initProductVariantHelper()` (`custom-scripts.js`) to hide any `.form-group` whose `ul[name]` contains only a single empty `<li>`, independent of `.product-variants-options--legacy` or CSS `:has()`, until Zid resolves Ticket `51884295333`.
  2. Hide `.am-wa-float` automatically on `/cart` and `/checkout` paths (or raise `bottom: 96px`), and add a **compact Sticky Mobile Add-to-Cart + Selected Size Bar** that appears on `/products/*` once the native `.btn-add-to-cart` scrolls above the viewport!

---

### ISSUE-10 `[P1]` — AOV Gap: `99 SAR` Flagship Thobe vs `195 SAR` Free Shipping Threshold (No Dynamic Free-Shipping Progress Bar or 1-Tap Outfit Bundle)
- **Expert Domains:** Saudi Consumer Psychology, CRO, Pricing & AOV Optimization.
- **Exact Location:** Product pages (`/products/*`), Cart drawer, and `/cart`.
- **Forensic Evidence:**
  - Flagship `white-thobe-plain-hidden-zipper` is priced at **`99.00 SAR`**, while free shipping starts at **`195 SAR`** (after discount, via RedBox & SPL).
  - A Saudi shopper buying 1 thobe (`99 SAR`) hits surprise shipping fees at checkout, driving cart abandonment. Buying **2 thobes (`198 SAR`)** or **1 Thobe (`99 SAR`) + 1 Shemagh (`~99–135 SAR`)** immediately crosses `195 SAR` and unlocks **Free Shipping**!
  - Furthermore, **Tabby** is NOT mentioned in verified store policies (`Tamara` 4 installments IS verified), yet shoppers expect ultra-clear trust microcopy right under the price:
    - `أول استبدال للمقاس أو اللون مجاني الشحن خلال 10 أيام`
    - `استلام أو استبدال مباشر من فرع مركز السالم (حي السامر — جدة)`
    - `قسّمها على 4 دفعات عبر تمارا بدون فوائد`
- **Ideal Fix for ChatGPT:**
  1. Inject a **Dynamic Free-Shipping Progress Bar** on product pages and `/cart`:
     - When cart = `0 SAR` on a `99 SAR` thobe page: *"أضف ثوباً ثانياً أو شماغاً (متبقي 96 ريال بعد إضافة هذا الثوب) لتحصل على شحن مجاني عبر ريدبوكس وسبل!"*
     - When cart >= `195 SAR`: *"مبروك! طلبك مؤهل الآن للشحن المجاني داخل السعودية."*
  2. Configure Zid **Bundle Offers (`bundle-offers.js` is already loaded on every product page!)**:
     - Bundle A: **عرض الدوام (ثوبان أبيض سادة بسحاب مخفي)** -> crosses `195 SAR` -> Automatic Free Shipping badge.
     - Bundle B: **طقم الجمعة والمناسبات (ثوب العرب + شماغ البسام/التاج/فالنتينو)** -> crosses `195 SAR` -> Automatic Free Shipping badge.
  3. Inject a clean **3-Point Saudi Trust Strip** directly below `.btn-add-to-cart` (using verified store facts only).

---

## 3. P1 SEO, GEO (AI SEARCH), STRUCTURED DATA & SAUDI CONTENT DEFECTS

### ISSUE-11 `[P1]` — `/shipping-and-payment` Has Homepage's Exact `<title>` & `<meta description>`, and Google Snippet Shows Hundreds of Raw City Names
- **Expert Domains:** On-Page SEO, SERP CTR, Information Architecture.
- **Exact Location:** `https://alarabalmasi.com/shipping-and-payment`
- **Forensic Evidence (Verified Live & in Google SERP Dec 3, 2026):**
  - Live crawl proves `/shipping-and-payment` has the **exact same `<title>` and `<meta name="description">`** as the Homepage (`/`):
    - Title: `العرب الماسي | ثياب سعودية وأشمغة ومستلزمات رجالية`
    - Meta Desc: `تسوّق ثياب ثوب العرب الرجالية والولادية، والأشمغة والغتر...`
  - In live Google Search results (`"alarabalmasi.com"`), Google displays `/shipping-and-payment` with a massive wall of raw city bullets (`المدن المغطاة * الرياض * الخرج * الدرعية * الدلم...`).
- **Ideal Fix for ChatGPT:**
  Set unique SEO metadata (or inject/override in template if Zid locks system route `/shipping-and-payment`, and link footer to `/pages/shipping-policy` with canonical clarity):
  - **Recommended Title:** `الشحن والدفع | شحن مجاني من 195 ريال وتمارا — العرب الماسي`
  - **Recommended Meta Description:** `تعرّف على خيارات الشحن لجميع مدن السعودية عبر سبل وريدبوكس (مجاني للطلبات من 195 ريال)، والاستلام من فرع السالم بجدة، والدفع عبر مدى وApple Pay وتمارا.`

---

### ISSUE-12 `[P1]` — Duplicate `<h1>` Tags Confirmed Across `9` Live Storefront Pages (`7` Shemaghs + `2` Branch Pages)
- **Expert Domains:** On-Page SEO, Semantic HTML.
- **Exact Affected URLs (All `9` Pages Verified in 174-URL Crawl on Dec 3, 2026):**
  1. `https://alarabalmasi.com/pages/branches` -> `["فروعنا", "فروع العرب الماسي للمستلزمات الرجالية في جدة"]`
  2. `https://alarabalmasi.com/pages/aldaffah-al-samer-jeddah` -> `["مركز الدفة للمستلزمات الرجالية | حي السامر جدة", "مركز الدفة للمستلزمات الرجالية – حي السامر جدة"]`
  3. `https://alarabalmasi.com/products/شماغ-البسام-بلس-23-أحمر`
  4. `https://alarabalmasi.com/products/شماغ-ماريو-فالنتينو-أحمر-كلاسيك-mvk1-إصدار-2026-قطن-100-إيطالي`
  5. `https://alarabalmasi.com/products/شماغ-التاج-الأبيض-2026-قطن-100-صناعة-سعودية`
  6. `https://alarabalmasi.com/products/شماغ-التاج-أحمر-كلاسيك-2026-رجالي-قطن-100-موديل-602`
  7. `https://alarabalmasi.com/products/شماغ-ميلانو-إيطاليا-أحمر-m-01-إصدار-2026-قطن-100-صناعة-إيطالية`
  8. `https://alarabalmasi.com/products/شماغ-ريتشي-لندن-أحمر-رسمي-r02-إصدار-2026-قطن-100-صناعة-إنجليزية`
  9. `https://alarabalmasi.com/products/شماغ-فالنتينو-أحمر-الجديد-موديل-2026-الأصلي-قطن-طبيعي-100-فائق-النقاء-متجر-العرب-الماسي`
- **Root Cause:** Zid's template renders the page/product title as `<h1>`, AND the rich-text HTML body inside those 7 product descriptions and 2 custom pages begins with a manual `<h1>...</h1>` tag!
- **Ideal Fix for ChatGPT:**
  Edit the HTML description of those **7 Shemagh products** and **2 branch pages** in Zid Dashboard, changing the inner `<h1>` inside the body content to `<h2>`. (Keep only the main template `<h1>`).

---

### ISSUE-13 `[P1]` — Category Slug vs Title vs Copy Mismatch (`/categories/1325322/mens-watches-luxury-gift-sets`) + Low-CTR High-Impression Pages
- **Expert Domains:** Saudi SEO Copywriting, Search Intent Alignment, SERP CTR.
- **Exact Locations:**
  1. `https://alarabalmasi.com/categories/1325322/mens-watches-luxury-gift-sets`:
     - URL slug says `mens-watches-luxury-gift-sets`, `<title>` says `اكسسوارات رجالية - العرب الماسي`, while the Google snippet says *"تصفّح الأقلام الرجالية والولادية المعروضة حاليًا..."* (mentions pens only!).
  2. High-impression, low-CTR pages from Search Console:
     - `/categories/1430043/sleep-jalabiyas-emirati-shirts` (`5,118` impressions, `1.72%` CTR)
     - `/products/thobe-qallab-zipper-plain` (`1,144` impressions, `0.70%` CTR)
     - `/blogs/samar-marjan-shopping-guide` (`534` impressions, `0.56%` CTR)
     - Query `"جلابيات مغربية رجالية"` (`139` impressions, `0.72%` CTR, avg position `6.71` — page 1 of Google, losing clicks due to weak title hook!).
- **Ideal Fix for ChatGPT:**
  1. Rewrite SEO `<title>` and `<meta description>` for the 4 high-impression URLs above using **price/trust/Jeddah-pickup hooks** (e.g., for Moroccan Jalabiya & Sleepwear: highlight available sizes, breathable fabric, fast KSA shipping free >= 195 SAR, and 3 Jeddah showrooms without inventing unverified claims).
  2. Align `/categories/1325322/mens-watches-luxury-gift-sets` intro copy and meta description with actual in-stock items (pens, cufflinks, accessories, gift sets) without changing the indexed URL unless a `301` is planned.

---

### ISSUE-14 `[P1]` — Blog Keyword Cannibalization (`35` Articles in `sitemap_blogs.xml` Competing on Identical Queries)
- **Expert Domains:** Content Strategy, Topical Authority, SEO Cannibalization.
- **Exact Location:** `https://alarabalmasi.com/sitemap_blogs.xml` (`36` URLs = `/blogs` index + `35` posts).
- **Forensic Evidence:**
  Multiple overlapping guides target the exact same search intent:
  - **Saudi Thobe:** `/blogs/saudi-mens-thobe-guide` vs `/blogs/saudi-thobe-complete-guide-2026` vs `/blogs/ready-thobe-jeddah` vs `/blogs/office-thobe-saudi-guide`
  - **Moroccan Jalabiya:** `/blogs/moroccan-jalabiya-mens-guide-2026` vs `/blogs/moroccan-jalabiya-guide`
  - **Bisht / Mishlah:** `/blogs/graduation-bisht-jeddah` vs `/blogs/luxury-bisht-guide`
  - **Shemagh / Al-Bassam:** `/blogs/best-shemagh-brands-2026` vs `/blogs/bassam-shemagh-guide` vs `/blogs/where-buy-shemagh-jeddah` vs `/blogs/shemagh-size-55-58-60-62`
  - **Jeddah Branches:** `/blogs/samar-marjan-shopping-guide` vs `/blogs/arab-almasi-jeddah-branches-winter-guide` vs `/blogs/aldaffah-marjan-winter-shopping-guide`
- **Ideal Fix for ChatGPT:**
  1. Differentiate each cluster using a **Hub-and-Spoke internal linking matrix**: designate 1 transactional Category/Product page as the primary target per money keyword, and differentiate blog titles strictly by sub-intent (e.g., `/blogs/moroccan-jalabiya-mens-guide-2026` = *Fabric & Sizing Guide for KSA*, `/blogs/moroccan-jalabiya-guide` = *Buying in Jeddah Showrooms vs Online — or merge & `301` the weaker duplicate to the stronger post*).
  2. Ensure every blog post includes an **above-the-fold Product/Category Comparison Card** linking directly to the `200 OK` canonical category/product URLs.

---

### ISSUE-15 `[P1]` — GEO / AI Search Gaps: Client-Side Only `ClothingStore` Schema, Missing `shippingDetails` & `FAQPage` on Products, and Thin `llms.txt`
- **Expert Domains:** GEO (Generative Engine Optimization), AEO, Schema.org Knowledge Graph.
- **Exact Locations:**
  - `https://alarabalmasi.com/llms.txt` (`2,973` bytes — HTTP `200`, `robots.txt` allows `GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`).
  - Product SSR `Schema[0]` (`@type: Product`) & `Schema[2]` (`@type: Organization`).
  - `custom-scripts.js` lines `433–551` (`injectGeoSchema()` — injected **900ms after `window.load`** via `scheduleIdle`!).
- **Forensic Evidence:**
  1. **AI Crawlers Do Not Wait for `window.load + 900ms` JS:** `GPTBot`, `OAI-SearchBot`, `ClaudeBot`, and `PerplexityBot` fetch raw SSR HTML without executing deferred idle JS! Thus, the rich `ClothingStore` + 3 `MensClothingStore` branches + `MerchantReturnPolicy` in `injectGeoSchema()` are **invisible to non-JS AI crawlers**!
  2. **Product `Schema[0]` (`@type: Product`)** has `offers` (`price: "99.00"`, `priceCurrency: "SAR"`, `priceValidUntil: "2027-02-28"`), `aggregateRating` (`4.9`, `10` reviews), and `sku`, **but lacks `offers.shippingDetails` (`OfferShippingDetails` showing free shipping >= 195 SAR / standard KSA shipping) and `offers.hasMerchantReturnPolicy`**, which Google Merchant/Search uses for **"Free 10-day returns / Shipping" rich badges in SERP**!
  3. **Zero `FAQPage` JSON-LD** on flagship product pages (also flagged by RankXSEO audit).
  4. **`llms.txt`** lacks exact prices, flagship product URLs, branch WhatsApp numbers, Google Maps coordinates, sizing matrix (`52–62 × S–XXL` for thobes; `55, 58, 60, 62` for shemaghs), and legal CR/Trademark trust facts.
- **Ideal Fix for ChatGPT:**
  1. Move `<script type="application/ld+json" id="am-geo-schema">` from `window.load` JS into **Zid Custom `<head>` HTML (إعدادات المتجر -> أكواد إضافية في الهيدر)** so it renders in **initial HTML** for `GPTBot`, `PerplexityBot`, `ClaudeBot`, and `Googlebot`! (Remove the JS injection from `custom-scripts.js` once placed in `<head>` to avoid duplication).
  2. Upgrade `llms.txt` to v2.0 with complete structured Markdown tables of flagship products + prices (SAR), sizing rules, exact 3 Jeddah branch addresses/WhatsApp/hours, shipping/exchange rules, and legal registration numbers (`CR 4030113177`, `TM-01-00-34943-26`).
  3. Embed 5–7 verified buyer FAQs + matching `FAQPage` schema inside the top 10 revenue product pages.

---

## 4. P2 IMAGES, SECURITY HEADERS, GOOGLE MAPS (GBP), SATELLITES & AUTOMATION

### ISSUE-16 `[P2]` — Empty `alt=""` & Missing `width`/`height` Attributes on `22–34` Images per Page in SSR HTML
- **Expert Domains:** Image SEO, Google Images Traffic, Accessibility, CLS.
- **Forensic Evidence (Across 174 Crawled URLs):**
  - `/products` -> `34 / 60` images have empty `alt=""`, `34` lack `width`/`height`.
  - `/categories/1325316/shemaghs-ghutras-shawls-collection` -> `34 / 64` empty `alt=""`, `38` lack dimensions.
  - `/categories/1430686/boys-thobes-collection` -> `29 / 44` empty `alt=""`.
  - `/products/غترة-بيضاء` -> `27 / 67` empty `alt=""`.
  - `/` (Homepage) -> `25 / 52` empty `alt=""`, `32` lack dimensions.
  - Note: `custom-scripts.js` line `428` patches empty `alt` client-side after `window.load` with generic `"العرب الماسي للمستلزمات الرجالية"`, which neither helps SSR Image SEO nor describes the specific product/color/angle.
- **Ideal Fix for ChatGPT:**
  Populate descriptive Arabic SSR `alt` attributes in Zid Product Media Manager for the top 30 products and homepage banners (e.g., `ثوب العرب رجالي أبيض سادة بسحاب مخفي — صورة أمامية توضح الياقة والقصة`).

---

### ISSUE-17 `[P2]` — Google Business Profile (Local Pack) Anomaly: `"العرب الماسي للمستلزمات الرجالية"` Listed as `"Open 24 hours"` atIncomplete Address `"حي، وهيب بن عمير, جدة"`
- **Expert Domains:** Local SEO, Google Maps / GBP Compliance, Customer Experience.
- **Exact Location:** Live Google Local Pack results for `"العرب الماسي" جدة` (Verified Dec 3, 2026).
- **Forensic Evidence:**
  Google Maps returns **4 listings**:
  1. `السالم للمستلزمات الرجالية` (`0539939530`, `4.2★ / 172 reviews`, closes `12:00 AM`) — Accurate.
  2. `الدفة للمستلزمات الرجالية` (`0561560303`, `4.3★ / 159 reviews`, closes `12:00 AM`) — Accurate.
  3. `الدفة للمستلزمات الرجالية | سوق المرجان بوابة 2 محل رقم 205` (`0558977126`, `4.3★ / 70 reviews`, closes `12:00 AM`) — Accurate.
  4. **`العرب الماسي للمستلزمات الرجالية`** (`0539939570`, `5.0★ / 5 reviews`, address: **`"حي، وهيب بن عمير, جدة"`** — missing `"السامر"` after `"حي"` — and hours: **`"Monday-Sunday: Open 24 hours"`**!).
- **Impact:** Setting `"Open 24 hours"` on a physical pin on Waheeb Bin Umayr St when physical showrooms close at midnight risks **1-star angry reviews** from late-night visitors AND **Google Business Profile suspension** for inaccurate storefront hours/duplicate pin on the same street!
- **Ideal Fix for ChatGPT:**
  Advise the owner in **Google Business Profile Manager**:
  - Fix the malformed district string `"حي، وهيب بن عمير"` -> `"حي السامر، شارع وهيب بن عمير، جدة"` across affected profiles.
  - Change `"العرب الماسي للمستلزمات الرجالية"` (`0539939570`) hours from `"Open 24 hours"` to real showroom/customer-service hours (or set *"Online service hours"* separately from physical *"Visiting hours"* per Google GBP guidelines).

---

### ISSUE-18 `[P2]` — Satellite Blogs (`alarabalmasi.blogspot.com` Health Score `43/100` & `alarabmsa19.wordpress.com` Typo `«العاخرة»`) Hurting Brand Authority
- **Expert Domains:** Off-Page SEO, Brand Reputation, Entity Hygiene.
- **Exact Locations:**
  1. `https://alarabalmasi.blogspot.com/` — Ahrefs Site Audit alert from **Dec 3, 2026 (`02:15 UTC`)**:
     - **Health Score: `43` / 100** across `285` internal URLs (`Errors: 165`, `Warnings: 278`).
     - `Canonical points to redirect: 136 URLs`, `302 redirect: 143 URLs` (confirmed live: mobile requests `302`-redirect to `?m=1`), `3XX redirect in sitemap: 29`, `Multiple meta description tags: 4`, `Multiple title tags: 2`.
  2. `https://alarabmsa19.wordpress.com/` — Live HTTP `200` (`421 KB`) checked Dec 3, 2026:
     - `hasAkhiraTypo: true` — still contains the embarrassing typo **«الأشمغة العاخرة»** instead of **«الأشمغة الفاخرة»**!
- **Ideal Fix for ChatGPT:**
  1. On **WordPress (`alarabmsa19.wordpress.com`)**: immediately search-and-replace `العاخرة` -> `الفاخرة`.
  2. On **Blogger (`alarabalmasi.blogspot.com`)**: fix the custom template `<head>` to remove duplicate `<title>` and `<meta name="description">` tags, ensure `<link rel="canonical" expr:href="data:blog.canonicalUrl"/>` uses Blogger's clean HTTPS canonical (`data:blog.canonicalUrl` without `?m=1`), and update all links pointing to `alarabalmasi.com` to use final `200 OK` canonical URLs (no `302` short category URLs).

---

### ISSUE-19 `[P2]` — Disabled HSTS Security Header (`Strict-Transport-Security: max-age=0`)
- **Expert Domains:** Cybersecurity, Infrastructure.
- **Exact Location:** HTTP Response Headers on `https://alarabalmasi.com/` (`strict-transport-security: max-age=0; includeSubDomains`).
- **Impact:** `max-age=0` instructs browsers to **expire/disable HSTS immediately**, leaving first-time `http://` connections vulnerable to SSL-stripping before redirect. (Note: `CSP upgrade-insecure-requests` and `X-Frame-Options: SAMEORIGIN` ARE present).
- **Ideal Fix for ChatGPT:**
  If Cloudflare DNS/Proxy is managed by the merchant (or via Zid infrastructure ticket), set `Strict-Transport-Security: max-age=31536000; includeSubDomains` once all subdomains are confirmed HTTPS.

---

### ISSUE-20 `[P2]` — Daily Zid-to-Google-Sheets GitHub Action (`zid-daily-sync.yml`) Skipped Every Day Since Nov 24, 2026
- **Expert Domains:** DevOps, Data Automation, Inventory Alerting.
- **Exact Location:** GitHub Repository `Alarabalmasi/-` -> `.github/workflows/zid-daily-sync.yml` & Open Issue `#2` (`P0: إكمال تفويض GitHub Actions وتشغيل أول مزامنة فعلية من زد إلى Google Sheets`).
- **Forensic Evidence:**
  `gh run list -R Alarabalmasi/-` on Dec 3, 2026 shows `Al Arab Al Masi - Zid to Google Sheets` completed with `conclusion: "skipped"` every single day (`Nov 24` through `Dec 2`), because the repository secret/variable gate (`ENABLE_ZID_SYNC` / Zid & Google OAuth secrets) has not been enabled yet. Meanwhile, Executive Sheet `1GtRjDlzEBy62EOjMBV9Zeyuj5vS-aR_hxlPtK2M_e1w` still shows stale baseline metrics (`139` impressions, `5` open P0/P1 tasks).
- **Ideal Fix for ChatGPT:**
  Configure the required repository secrets in `https://github.com/Alarabalmasi/-/settings/secrets/actions` and enable the workflow gate so daily variant-level stock and order synchronization updates Google Sheets automatically.

---

## 5. READY-TO-SEND ARABIC REPLY FOR ZID SUPPORT TICKET `52147403135` (RECEIVED DEC 3, 2026)

> **Context for ChatGPT / Store Owner:** Zid Support asked today (Dec 3, 2026, 17:46 +0300) to check `GTM-MBRWCMKS` purchase tag settings and test a purchase in GA4 DebugView. **Fix `ISSUE-02` in GTM first** (consolidate to the single active GA4 ID `G-W83WXD138P` and set `ecommerce` macro `M[9]` to Data Layer Version 2), run one test order in DebugView, then paste this exact reply into Zid Ticket `52147403135`:

```text
السلام عليكم ورحمة الله وبركاته،
شكراً لفريق زد التقني على فحص الطلبين 502913674 و502907257.

قمنا بمراجعة حاوية Google Tag Manager (GTM-MBRWCMKS) وتبين ما يلي:
1. الحاوية كانت تحمّل معرفي قياس GA4 معاً (G-W83WXD138P و G-70MSN45X9X)، بينما وسم أحداث التجارة الإلكترونية (purchase) كان موجهاً إلى المعرف G-W83WXD138P فقط، إضافةً إلى ضبط متغير ecommerce على الإصدار الأول من طبقة البيانات (Version 1).
2. قمنا بتوحيد معرف القياس المعتمد، وتحديث متغير ecommerce إلى الإصدار الثاني (Version 2) المتوافق مع دفع حدث purchase عبر gtmDataLayer.
3. مرفق لكم لقطة شاشة من أداة DebugView في Google Analytics بعد إجراء الاختبار للتحقق من وصول حدث purchase كاملًا مع transaction_id والقيمة.

نرجو في حال وجود أي إعداد إضافي لتفعيل الإرسال من طرف الخادم (Server-Side / CAPI) عبر زد إرشادنا إليه لتفادي فقدان الأحداث بسبب مانعات الإعلانات في متصفحات الجوال.
شكراً لكم.
```

---

## 6. STEP-BY-STEP EXECUTION QUEUE FOR CHATGPT

When the user asks you (ChatGPT) to start fixing these issues, execute them in this exact order:

1. **Step 1 — Confirm Active Theme (`Soft v2.65.0` vs `Numou`):** Ask the user or check Zid Dashboard (`تخصيص المظهر`) whether they want patches applied to live **Soft v2.65.0** or migrated into **Numou**.
2. **Step 2 — Fix Tracking & Ad Spend Waste (`ISSUE-01` & `ISSUE-02`):** Guide/generate exact GTM `GTM-MBRWCMKS` container cleanup (remove `G-70MSN45X9X`, upgrade `M[9]` to DataLayer v2, delete the 6 broken/cart/checkout URL conversions in `AW-17114107099`, add Conversion Linker + real `purchase` tag) and close Zid Ticket `52147403135`.
3. **Step 3 — Fix Crawl, Canonical & Sitemap Blockers (`ISSUE-03`, `ISSUE-04`, `ISSUE-11`, `ISSUE-12`):**
   - Replace all 16 `302` short category/page links in Zid Navigation Menus with `200 OK` full-slug URLs.
   - Add `301` redirect for `/products/مشلح-او-سديري-مطرز-خاص` -> `/categories/1325332/sadiriyat-luxury-collection`.
   - Fix duplicate `<h1>` -> `<h2>` inside the 7 Shemagh product descriptions and 2 branch pages.
   - Fix `/shipping-and-payment` duplicate title/meta description.
4. **Step 4 — Deploy Mobile UX, Speed & CRO Upgrade (`ISSUE-06`, `ISSUE-07`, `ISSUE-08`, `ISSUE-09`, `ISSUE-10`):**
   - Deliver updated `styles.css` + `custom-scripts.js` (`v3.9`) containing:
     - Fixed homepage hero LCP selector + responsive `srcset` upgrade
     - Visible mobile RTL Breadcrumbs (`<nav class="am-breadcrumb">`)
     - JS fallback hiding empty 3rd option `المقاس: [""]` on White Thobe
     - Sticky Mobile Add-to-Cart bar + `/cart` & `/checkout` `.am-wa-float` collision guard
     - Dynamic `195 SAR` Free-Shipping Progress Bar + 3-point Saudi Trust Strip
     - Touchstart/hover link prefetching to mask Zid's uncached TTFB, plus stripping duplicate variant media in Zid Catalog to cut `947 KB` `window.productObj` in half.
5. **Step 5 — Deploy GEO (`llms.txt` v2 + SSR `<head>` Schema + Product `FAQPage` & `shippingDetails`) (`ISSUE-13`, `ISSUE-14`, `ISSUE-15`, `ISSUE-16`):**
   - Move `am-geo-schema` into Zid `<head>` custom HTML so `GPTBot`/`PerplexityBot`/`ClaudeBot` read it without JS.
   - Publish `llms.txt` v2 and rewrite low-CTR titles/descriptions.
6. **Step 6 — Clean Up Google Maps GBP, Satellites & Merchant Feed (`ISSUE-05`, `ISSUE-17`, `ISSUE-18`, `ISSUE-19`, `ISSUE-20`):**
   - Fix `"Open 24 hours"` & `"حي، وهيب بن عمير"` in GBP, fix `العاخرة` -> `الفاخرة` on WordPress, fix `alarabalmasi.blogspot.com` canonical/302 template errors, and apply GMC Supplemental/Attribute Rules if Zid Ticket `51909061238` remains unresolved.
