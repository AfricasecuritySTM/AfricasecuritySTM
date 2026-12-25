:root {
  color-scheme: light;
  --ink: #18283d;
  --muted: #697a8f;
  --muted-soft: #93a0ae;
  --line: #e3e9f0;
  --surface: #ffffff;
  --surface-soft: #f7f9fc;
  --canvas: #f2f5f8;
  --navy: #10233b;
  --navy-soft: #1c3552;
  --blue: #2d6ca9;
  --blue-soft: #eaf2fa;
  --green: #1b7653;
  --green-soft: #e8f5ee;
  --amber: #8b610f;
  --amber-soft: #fff4dd;
  --shadow: 0 8px 25px rgba(22, 42, 66, .055);
  font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
}

* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body { margin: 0; background: var(--canvas); color: var(--ink); line-height: 1.48; }
button, select { font: inherit; }
a { color: inherit; }
[hidden] { display: none !important; }

.site-header { background: var(--navy); color: #f7faff; }
.header-inner {
  width: min(900px, calc(100% - 32px));
  min-height: 78px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
}
.brand-lockup { display: inline-flex; text-decoration: none; flex: 0 0 auto; }
.brand-box {
  min-width: 105px;
  min-height: 58px;
  padding: 7px 12px;
  border: 1px solid rgba(218, 231, 246, .58);
  border-radius: 10px;
  background: rgba(255, 255, 255, .055);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  box-shadow: inset 0 1px 0 rgba(255,255,255,.07);
}
.brand-mark { color: #fff; font-size: 22px; line-height: 1; font-weight: 900; letter-spacing: .07em; }
.brand-name { max-width: 145px; margin-top: 5px; color: #d4dfed; font-size: 8px; line-height: 1.15; font-weight: 700; letter-spacing: .025em; }
.header-project-nav { display: flex; align-items: center; gap: 10px; }
.header-project-nav label { color: #b9c8d9; font-size: 9px; font-weight: 850; letter-spacing: .12em; white-space: nowrap; }
.header-project-nav select {
  width: min(300px, 47vw);
  min-width: 205px;
  padding: 9px 34px 9px 11px;
  border: 1px solid #455c77;
  border-radius: 9px;
  color: #f8fbff;
  background: var(--navy-soft);
  font-size: 11px;
  cursor: pointer;
}
.header-project-nav select:focus { outline: 2px solid #a7c9eb; outline-offset: 2px; }
.header-project-nav option { color: var(--ink); background: #fff; }

.page-shell { width: min(820px, calc(100% - 32px)); margin: 0 auto; }
.intro-section { padding: 23px 0 14px; }
.eyebrow { margin: 0 0 4px; color: var(--blue); font-size: 8px; font-weight: 900; letter-spacing: .14em; text-transform: uppercase; }
h1, h2, h3, p { margin-top: 0; }
h1 { margin-bottom: 5px; color: var(--navy); font-size: clamp(23px, 3.7vw, 31px); line-height: 1.1; letter-spacing: -.04em; }
.intro-copy { max-width: 680px; margin: 0; color: var(--muted); font-size: 11px; }
.portfolio-summary {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 7px;
  padding: 9px 0 12px;
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
}
.summary-item { min-width: 0; display: flex; align-items: baseline; gap: 6px; padding: 5px 10px; border: 1px solid var(--line); border-radius: 7px; background: rgba(255,255,255,.73); }
.summary-item span { color: var(--muted); font-size: 9px; }
.summary-item strong { color: var(--navy); font-size: 11px; font-weight: 850; white-space: nowrap; }
#portfolio-spend { font-size: 10px; }
.sequence-line { display: flex; align-items: center; gap: 7px; overflow-x: auto; padding: 10px 1px 2px; color: var(--muted); white-space: nowrap; scrollbar-width: thin; }
.sequence-line span { font-size: 9px; font-weight: 750; }
.sequence-line b { color: #a6b3c1; font-size: 11px; font-weight: 500; }
.project-workspace { margin: 15px 0 27px; }
.project-shell { padding: 17px 19px 18px; border: 1px solid var(--line); border-radius: 15px; background: var(--surface); box-shadow: var(--shadow); }
.project-heading { padding-bottom: 12px; border-bottom: 1px solid var(--line); }
.project-heading-meta { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; margin-bottom: 6px; }
.project-code { color: var(--muted-soft); font-size: 8px; font-weight: 850; letter-spacing: .12em; }
.status-pill { display: inline-flex; align-items: center; padding: 3px 8px; border-radius: 99px; font-size: 8px; font-weight: 850; }
.status-active { color: var(--green); background: var(--green-soft); }
.status-planned { color: var(--amber); background: var(--amber-soft); }
.project-heading h2 { margin: 0 0 4px; font-size: 21px; line-height: 1.15; letter-spacing: -.035em; }
.project-description { max-width: 680px; margin: 0 0 7px; color: var(--muted); font-size: 10px; }
.repository-link { display: inline-flex; align-items: center; gap: 5px; color: var(--blue); font-size: 9px; font-weight: 800; text-decoration: none; }
.repository-link:hover { text-decoration: underline; }
.repository-link.is-unavailable { color: var(--muted-soft); cursor: default; }
.visual-section, .resource-review, .engineering-records { padding-top: 14px; }
.section-heading-row { display: flex; align-items: end; justify-content: space-between; gap: 10px; }
.section-heading-row h3 { margin: 0; color: var(--ink); font-size: 14px; letter-spacing: -.02em; }
.gallery-counter, .component-count, .record-count { color: var(--muted-soft); font-size: 8px; font-weight: 850; letter-spacing: .09em; white-space: nowrap; }

.gallery-frame {
  position: relative;
  min-height: 150px;
  margin-top: 8px;
  padding: 9px;
  overflow: hidden;
  border: 1px solid #e0e7ef;
  border-radius: 11px;
  background: linear-gradient(130deg, #f4f7fb, #eaf0f6);
}
.gallery-empty { min-height: 132px; display: grid; grid-template-columns: minmax(0, 1fr); align-items: stretch; }
.empty-visual { min-height: 132px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 7px; padding: 15px; border: 1px dashed #c4d1df; border-radius: 8px; color: #718399; background: rgba(255,255,255,.58); text-align: center; }
.empty-visual-kicker { font-size: 8px; font-weight: 850; letter-spacing: .1em; }
.empty-visual strong { font-size: 11px; font-weight: 750; }
.empty-visual p { max-width: 390px; margin: 0; color: var(--muted); font-size: 9px; text-align: center; }
.gallery-track { display: grid; grid-template-columns: minmax(0, 1fr); }
.gallery-slot { position: relative; min-width: 0; overflow: hidden; aspect-ratio: 16 / 7; border-radius: 8px; background: #dfe7f0; }
.gallery-slot img, .gallery-slot video { display: block; width: 100%; height: 100%; object-fit: cover; background: #17263b; }
.gallery-slot video { object-fit: contain; }
.gallery-kind-label { position: absolute; top: 9px; left: 9px; padding: 4px 7px; border-radius: 5px; color: #fff; background: rgba(13, 29, 48, .78); font-size: 8px; font-weight: 800; letter-spacing: .04em; text-transform: uppercase; }
.gallery-slot-caption { position: absolute; right: 8px; bottom: 8px; left: 8px; padding: 6px 8px; border-radius: 5px; color: #fff; background: rgba(13, 29, 48, .76); font-size: 9px; line-height: 1.35; }
.gallery-slot.is-entering-from-right { animation: gallery-slide-from-right .32s ease-out both; }
.gallery-slot.is-entering-from-left { animation: gallery-slide-from-left .32s ease-out both; }
@keyframes gallery-slide-from-right { from { opacity: .35; transform: translateX(22px); } to { opacity: 1; transform: translateX(0); } }
@keyframes gallery-slide-from-left { from { opacity: .35; transform: translateX(-22px); } to { opacity: 1; transform: translateX(0); } }
.media-fallback { width: 100%; height: 100%; min-height: 150px; display: flex; flex-direction: column; justify-content: center; align-items: center; gap: 5px; padding: 16px; color: var(--muted); background: linear-gradient(130deg, #eef3f8, #e0e8f1); text-align: center; }
.media-fallback strong { color: var(--ink); font-size: 11px; }
.media-fallback span { font-size: 9px; }
.gallery-control { position: absolute; z-index: 2; top: 50%; width: 27px; height: 27px; display: grid; place-items: center; transform: translateY(-50%); border: 1px solid rgba(255,255,255,.8); border-radius: 50%; color: white; background: rgba(16,35,59,.78); font-size: 20px; line-height: 1; cursor: pointer; }
.gallery-control:hover { background: rgba(16,35,59,.96); }
.gallery-prev { left: 14px; }
.gallery-next { right: 14px; }
.gallery-footer { min-height: 19px; display: flex; align-items: center; justify-content: space-between; gap: 10px; padding-top: 6px; }
.gallery-dots { display: flex; align-items: center; gap: 5px; }
.gallery-dots:empty { display: none; }
.gallery-dot { width: 5px; height: 5px; padding: 0; border: 0; border-radius: 99px; background: #c8d2de; cursor: pointer; }
.gallery-dot[aria-current="true"] { width: 14px; background: var(--blue); }
.gallery-hint { color: var(--muted-soft); font-size: 8px; }

.resource-review { border-top: 1px solid var(--line); margin-top: 10px; }
.resource-heading { margin-bottom: 6px; }
.tracker-intro { margin: 0 0 8px; color: var(--muted); font-size: 9px; }
.tracker-intro code { padding: 1px 4px; border-radius: 4px; color: var(--navy); background: var(--blue-soft); font-size: 8px; }
.table-scroll { overflow-x: auto; border: 1px solid var(--line); border-radius: 8px; }
.bom-table { width: 100%; min-width: 760px; border-collapse: collapse; text-align: left; }
.bom-table th, .bom-table td { padding: 8px 9px; border-bottom: 1px solid var(--line); font-size: 9px; }
.bom-table th { color: var(--muted); background: var(--surface-soft); font-size: 8px; font-weight: 850; letter-spacing: .035em; }
.bom-table td { color: var(--ink); }
.bom-table th:nth-child(1), .bom-table td:nth-child(1) { width: 31%; }
.bom-table th:nth-child(2), .bom-table td:nth-child(2) { width: 8%; text-align: center; }
.bom-table th:nth-child(3), .bom-table td:nth-child(3), .bom-table th:nth-child(4), .bom-table td:nth-child(4) { width: 14%; text-align: right; white-space: nowrap; }
.bom-table th.status-column, .bom-table td.status-cell { width: 16.5%; text-align: center; }
.bom-table tr:last-child td { border-bottom: 0; }
.component-name { font-weight: 750; }
.numeric-cell { font-variant-numeric: tabular-nums; }
.subtotal-cell { font-weight: 800; }
.status-cell { border-left: 1px solid #edf1f5; }
.purchase-indicator { min-width: 22px; min-height: 22px; display: inline-flex; align-items: center; justify-content: center; padding: 2px 7px; border-radius: 99px; font-size: 11px; font-weight: 900; }
.purchase-indicator.is-current { color: var(--amber); background: var(--amber-soft); }
.purchase-indicator.is-inactive { color: #9aa6b4; background: #f0f3f6; }
.empty-table-cell { color: var(--muted); text-align: center; }
.procurement-totals { margin-top: 8px; overflow: hidden; border: 1px solid var(--line); border-radius: 8px; background: var(--surface-soft); }
.cost-line { display: flex; justify-content: space-between; align-items: center; gap: 12px; padding: 7px 10px; border-bottom: 1px solid var(--line); font-size: 9px; }
.cost-line:last-child { border-bottom: 0; }
.cost-line span { color: var(--muted); }
.cost-line strong { color: var(--ink); font-size: 10px; font-variant-numeric: tabular-nums; text-align: right; }
.cost-grand-total { background: var(--navy); }
.cost-grand-total span, .cost-grand-total strong { color: #fff; }
.cost-grand-total strong { font-size: 12px; }
.resource-summary { display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap; gap: 6px 12px; padding: 7px 1px 0; }
.resource-summary span { color: var(--muted); font-size: 8px; }
#purchase-summary { color: var(--navy); font-weight: 800; }

.engineering-records { margin-top: 11px; border-top: 1px solid var(--line); }
.records-heading { align-items: end; margin-bottom: 8px; }
.records-intro { margin: 3px 0 0; color: var(--muted); font-size: 9px; }
.document-links { display: grid; grid-template-columns: 1fr; gap: 0; margin: 0; padding: 0; list-style: none; border: 1px solid var(--line); border-radius: 9px; overflow: hidden; }
.document-link-row { min-width: 0; display: flex; align-items: center; gap: 9px; padding: 8px 10px; border-bottom: 1px solid var(--line); background: #fff; }
.document-link-row:last-child { border-bottom: 0; }
.document-number { flex: 0 0 25px; color: var(--muted-soft); font-size: 8px; font-weight: 900; font-variant-numeric: tabular-nums; }
.document-link { min-width: 0; flex: 1; display: flex; align-items: center; justify-content: space-between; gap: 8px; color: var(--ink); font-size: 9px; font-weight: 750; text-decoration: none; }
.document-link:hover { color: var(--blue); }
.document-link.is-unavailable { color: #8a97a6; cursor: default; }
.document-link-status { flex: 0 0 auto; color: var(--muted-soft); font-size: 8px; font-weight: 650; }
.document-link .external-mark { color: var(--blue); font-size: 11px; }
.links-note { margin: 7px 1px 0; color: var(--muted-soft); font-size: 8px; }
.site-footer { display: flex; justify-content: space-between; gap: 12px; padding: 12px 0 20px; border-top: 1px solid var(--line); color: var(--muted-soft); font-size: 8px; }

@media (max-width: 620px) {
  .header-inner { min-height: 72px; width: min(100% - 24px, 820px); gap: 10px; }
  .brand-box { min-width: 88px; min-height: 52px; padding: 6px 8px; }
  .brand-mark { font-size: 19px; }
  .brand-name { max-width: 112px; font-size: 7px; }
  .header-project-nav { flex: 1; justify-content: flex-end; align-items: flex-start; flex-direction: column; gap: 3px; }
  .header-project-nav label { font-size: 7px; }
  .header-project-nav select { width: 100%; min-width: 0; max-width: 100%; padding: 8px 8px; font-size: 9px; }
  .page-shell { width: min(100% - 24px, 820px); }
  .intro-section { padding-top: 19px; }
  .portfolio-summary { gap: 5px; }
  .summary-item { padding: 5px 7px; }
  .summary-item span { font-size: 8px; }
  .summary-item strong { font-size: 9px; }
  .sequence-line { gap: 5px; }
  .sequence-line span { font-size: 8px; }
  .project-shell { padding: 13px 12px 14px; border-radius: 12px; }
  .gallery-frame { min-height: 116px; padding: 6px; }
  .gallery-empty { min-height: 116px; }
  .empty-visual { min-height: 116px; padding: 12px; }
  .gallery-slot { aspect-ratio: 16 / 9; }
  .gallery-slot-caption { font-size: 8px; }
  .gallery-control { width: 23px; height: 23px; font-size: 17px; }
  .gallery-prev { left: 8px; }
  .gallery-next { right: 8px; }
  .bom-table th, .bom-table td { padding: 7px 6px; font-size: 8px; }
  .bom-table th { font-size: 7px; }
  .cost-line { padding: 7px 8px; }
  .site-footer { flex-direction: column; }
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { scroll-behavior: auto !important; animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; }
}
