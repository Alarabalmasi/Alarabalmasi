# 19 — لوحة القيادة التنفيذية ونظام الرقابة الذاتية (SINGLE SOURCE OF TRUTH)

يرتبط هذا المجلد مباشرةً بـ:
1. **غرفة العمليات الحية للوكيل التنفيذي (`http://localhost:4090`)** في `src/server/index.ts` و`src/web/`.
2. **لوحة المتابعة التنفيذية في Google Sheets:** `1GtRjDlzEBy62EOjMBV9Zeyuj5vS-aR_hxlPtK2M_e1w`.
3. **اللقطة الموحدة لمؤشرات المتجر والكتالوج والقياس:** [`unified_kpi_snapshot.json`](./unified_kpi_snapshot.json).
4. **مراقب الرقابة الذاتية المستمرة (Phase 25):** [`self_healing_monitor.mjs`](./self_healing_monitor.mjs) — يُشغّل عبر:
   ```bash
   node AL_ARAB_AL_MASI_MASTER_GROWTH_V5/19_EXECUTIVE_DASHBOARD/self_healing_monitor.mjs
   ```
