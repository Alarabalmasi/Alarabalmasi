# 07 — تقرير التحقق من التتبع والبكسلات والتحويلات (ZERO-DUPLICATION TRACKING ENGINE)

## 1. جرد منظومة القياس المكتشفة فعلياً على `alarabalmasi.com`

| الأداة / المنصة | المعرف المكتشف في الكود الحيّ | طريقة التحميل | الحالة التشخيصية |
| :--- | :--- | :--- | :---: |
| **Google Tag Manager** | `GTM-MBRWCMKS` | محمّل في `<head>` مع جسر `window.dataLayer` → `window.gtmDataLayer` و`var merchantGTM = true` | `CONFIRMED_ACTIVE` |
| **Google Analytics 4 (داخل GTM)** | `G-70MSN45X9X` + `G-QMKCHGQ3W9` + `G-W83WXD138P` | **3 معرفات GA4 مختلفة محمّلة داخل نفس حاوية GTM!** | `CONFIRMED_DUPLICATION_RISK (P0)` |
| **Google Ads Conversion** | `AW-17114107099` | داخل حاوية `GTM-MBRWCMKS` | `CONFIRMED_PRESENT (UNVERIFIED_PURCHASE_FIRE)` |
| **Snapchat Pixel** | `29946ff7-210f-4ce7-8d34-8aae4148e8bd` | عبر `GTM-MBRWCMKS` (`snaptr`) + فاحص زد `fe()` يمنع تكرار `zamSNAPTR` | `CONFIRMED_PRESENT` |
| **TikTok Pixel** | `DBUCL7RC77UB463C5UO0` | عبر `GTM-MBRWCMKS` (`ttq.instance`) | `CONFIRMED_PRESENT` |
| **Zid Native CAPI / Events** | `/api/v1/events` + `RaqeebStoreId: 4d712ef6-da77-4426-870c-3331f6cba6bf` | عبر `conversion-events.js` و`tracking.js` (`window.enableServerConversionEvents = true`) | `CONFIRMED_ACTIVE` |
| **PostHog (المشروع المرجعي `744869`)** | **غير موجود** لا في HTML المتجر ولا داخل حاوية `GTM-MBRWCMKS` | لم يتم العثور على أي استدعاء `posthog` أو `phc_` في الـ 142 صفحة أو في ملف `gtm.js` | `CONFIRMED_MISSING` |

---

## 2. تشخيص الأحداث والمعلمات (Events & Parameters Audit)

1. **خطر تضاعف البيانات في GA4 (`G-70MSN45X9X` / `G-QMKCHGQ3W9` / `G-W83WXD138P`):**
   - وجود 3 معرفات GA4 داخل `GTM-MBRWCMKS` يؤدي إلى إرسال نفس أحداث `page_view`, `view_item`, `add_to_cart`, `begin_checkout`, `purchase` ثلاث مرات أو تشتيت الإسناد بين 3 ملكيات مختلفة.
   - **الإجراء الإلزامي:** الإبقاء على ملكية GA4 الرسمية الواحدة المعتمدة للمتجر وتعطيل المعرفين الإضافيين داخل GTM، مع التأكد من عدم تكرار إرسال الحدث بين `zidTracking` و`GTM`.
2. **أحداث المتجر القياسية في زد (`conversion-events.js` و`tracking.js`):**
   - يدعم المتجر أصلياً عبر حزمة `v3.40.0`: `page_view`, `view_content` / `view_item` (`sendGaProductDetailViewedEvent`), `add_to_cart` (`sendGaProductAddToCartEvent`), `remove_from_cart`, `initiate_checkout` (`sendStartCheckoutEvent`), `add_payment_info`, و`purchase` (مع `event-id` لمنع التكرار عبر `/api/v1/events`).
3. **فصل نقرات واتساب والمكالمات والاتجاهات عن المبيعات المؤكدة:**
   - زر واتساب العائم (`#am-wa-float`) وروابط واتساب الفروع في `/pages/branches` تعمل، لكن يجب ربطها في GTM بحدث مخصص منفصل (`whatsapp_click`, `phone_click`, `branch_directions_click`) **كمؤشر تفاعل ثانوي (Micro-conversion)** وعدم احتسابها ضمن قيمة مبيعات `purchase` أو `ROAS` الإعلاني.
