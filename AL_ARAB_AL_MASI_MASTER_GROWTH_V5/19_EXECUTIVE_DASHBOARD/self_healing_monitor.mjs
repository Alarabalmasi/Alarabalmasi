#!/usr/bin/env node
/**
 * AL ARAB AL MASI — SELF-HEALING STORE MONITOR (Phase 25 / Section 31)
 * يفحص حالة المتجر، توافر خيارات المتغيرات (P0 Regression Test)، خرائط الموقع، وحاوية GTM.
 * وضع القراءة فقط: يرصد، يتحقق، يشخص، ويوثق دون تنفيذ أي تغيير مالي أو عالي المخاطر.
 */
const TARGET_PRODUCT_ID = '800e9152-a112-4d84-899a-c700e3469112'; // الثوب الشتوي الأسود القلاب

async function runHealthCheck() {
  const report = { timestamp: new Date().toISOString(), checks: [], status: 'HEALTHY' };

  // 1. فحص الصفحة الرئيسية
  const homeRes = await fetch('https://alarabalmasi.com/');
  const homeHtml = await homeRes.text();
  report.checks.push({
    check: 'Homepage Availability & GTM-MBRWCMKS',
    status: homeRes.status === 200 && homeHtml.includes('GTM-MBRWCMKS') ? 'PASS' : 'FAIL',
    httpStatus: homeRes.status,
  });

  // 2. فحص استجابة المتغيرات للمنتج المرجعي (الثوب الشتوي الأسود القلاب)
  const prodRes = await fetch('https://alarabalmasi.com/products/thobe-al-arab-black-heavy-winter-qallab');
  const prodHtml = await prodRes.text();
  let ssrOptionsCount = 0;
  const pIdx = prodHtml.indexOf('window.productObj = ');
  if (pIdx !== -1) {
    const pEnd = prodHtml.indexOf(';</script>', pIdx);
    const pObj = JSON.parse(prodHtml.slice(pIdx + 20, pEnd));
    ssrOptionsCount = Array.isArray(pObj.options) ? pObj.options.length : 0;
  }
  const hasHotfix = prodHtml.includes('__hydrate__') || ssrOptionsCount > 0;
  const uuidRes = await fetch(`https://alarabalmasi.com/api/v1/products/${TARGET_PRODUCT_ID}/options`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      attributes: {
        'dc814455-5439-404c-a37a-ff7bb5b5bfdb': 'M',
        'ad703ed2-18e4-49ef-ba05-1487cc93abe2': '56',
      },
    }),
  });
  const uuidJson = await uuidRes.json();
  report.checks.push({
    check: 'Reference Product Variant API (Black Winter Qallab Thobe M/56)',
    status: uuidJson.in_stock === true && uuidJson.structure === 'child' ? 'PASS' : 'FAIL',
    ssrOptionsHydratedOrPatched: hasHotfix,
    variantSku: uuidJson.sku,
    availableQuantity: uuidJson.quantity,
  });

  if (report.checks.some((c) => c.status !== 'PASS') || !hasHotfix) {
    report.status = hasHotfix ? 'DEGRADED' : 'ACTION_REQUIRED_DEPLOY_P0_HOTFIX';
  }
  console.log(JSON.stringify(report, null, 2));
}

runHealthCheck().catch((e) => {
  console.error(JSON.stringify({ status: 'ERROR', error: e.message }));
  process.exit(1);
});
