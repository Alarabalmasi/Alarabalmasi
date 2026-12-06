# دليل التنظيف الجراحي لتتبع GTM-MBRWCMKS وإعلانات Google (`AW-17114107099`)

## 1. الأدلة المؤكدة من تفكيك الحاوية الحية (Version 20 — 658 KB)
1. **إعلانات Google (`AW-17114107099`) — وسم `T[20]` (`tag_id: 40`):**
   يسجّل 6 تحويلات مبنية على مجرد زيارة الصفحات (`page_view`) بدون قيمة مالية، ومنها 3 روابط مكررة النطاق:
   - `VlpGCK6ksqkbENuZ0uA_` -> `/cart`
   - `ckxbCNbDlJwbENuZ0uA_` -> `/checkout`
   - `OhYTCObu8u4aENuZ0uA_` -> `/checkout/single-checkout`
   - `SR7rCMKRwKkbENuZ0uA_` -> `/https://alarabalmasi.com/cart/view` (معطوب)
   - `WS2BCMieqd8aENuZ0uA_` -> `/:https` (معطوب)
   - `VDW3CJ76sqkbENuZ0uA_` -> `/https://alarabalmasi.com/` (معطوب)
   كما تغيب عن الحاوية **أداة Conversion Linker** و**وسم Google Ads Purchase Tag** المرتبط بحدث `purchase`.
2. **تضاعف GA4 (`T[30]/T[38]` vs `T[31]/T[37]`):**
   الحاوية تحمّل معرفين معاً (`G-70MSN45X9X` و`G-W83WXD138P`)، لكن وسم التجارة الإلكترونية `T[35]` يرسل أحداث `view_item, add_to_cart, begin_checkout, purchase` إلى `G-W83WXD138P` فقط.
3. **إعداد متغير `ecommerce` (`M[9]`):**
   مضبوط على `Data Layer Version 1` بدلاً من `Version 2`.
4. **غياب PostHog (`744869`):**
   غير موجود لا في HTML ولا في `GTM-MBRWCMKS`.

## 2. خطوات الإصلاح الآمن
1. **Google Ads (`AW-17114107099`) > الأهداف > التحويلات:** حوّل جميع التحويلات الـ 6 المعتمدة على `page_view` إلى **ثانوية (Secondary)** أو احذف الروابط المعطوبة الثلاثة.
2. **GTM (`GTM-MBRWCMKS`):**
   - أضف وسم **Conversion Linker** على مشغل `All Pages`.
   - أضف وسم **Google Ads Conversion Tracking** (نوع `Purchase`) على مشغل `Custom Event: purchase`، واربط:
     - `Conversion Value`: متغير طبقة البيانات `ecommerce.value` (Version 2)
     - `Transaction ID`: `ecommerce.transaction_id`
     - `Currency Code`: `ecommerce.currency`
   - أوقف وسم Google Tag الخاص بـ `G-70MSN45X9X` واعتمد `G-W83WXD138P` كمعرف موحد (بعد تأكيد ربطه بـ Search Console وGoogle Ads).
   - عدّل متغير `ecommerce` (`M[9]`) من Version 1 إلى Version 2.
   - أضف وسماً مخصّصاً لأحداث التحويل على أزرار **الواتساب** (`am-wa-click`) و**الاستبدال/زيارة الفروع** (`am-branch-map-click`).
3. **الرد الجاهز على تذكرة دعم زد المفتوحة `52147403135` (الواردة 3 ديسمبر 2026):**
```text
السلام عليكم ورحمة الله وبركاته،
شكراً لفريق زد التقني على فحص الطلبين 502913674 و502907257.

قمنا بمراجعة حاوية Google Tag Manager (GTM-MBRWCMKS) وتبين ما يلي:
1. الحاوية كانت تحمّل معرفي قياس GA4 معاً (G-W83WXD138P وG-70MSN45X9X)، بينما وسم أحداث التجارة الإلكترونية (purchase) كان موجهاً إلى المعرف G-W83WXD138P فقط، إضافةً إلى ضبط متغير ecommerce على Version 1.
2. قمنا بتوحيد معرف القياس المعتمد، وتحديث متغير ecommerce إلى Version 2 المتوافق مع دفع حدث purchase عبر gtmDataLayer.
3. مرفق لكم لقطة شاشة من أداة DebugView في Google Analytics بعد إجراء الاختبار للتحقق من وصول حدث purchase كاملًا مع transaction_id والقيمة.

نرجو في حال وجود أي إعداد إضافي لتفعيل الإرسال من طرف الخادم (Server-Side / CAPI) عبر زد إرشادنا إليه لتفادي فقدان الأحداث بسبب مانعات الإعلانات في متصفحات الجوال.
شكراً لكم.
```
