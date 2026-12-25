<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="SSI Implementation Sequence: a visual index of Smart Sentinel Infrastructure projects, procurement and engineering records.">
  <meta name="theme-color" content="#10233b">
  <title>SSI Implementation Sequence</title>
  <link rel="stylesheet" href="style.css">
  <script src="script.js" defer></script>
</head>
<body>
  <header class="site-header" id="top">
    <div class="header-inner">
      <a class="brand-lockup" href="#top" aria-label="Smart Sentinel Infrastructure home">
        <span class="brand-box">
          <strong class="brand-mark">SSI</strong>
          <span class="brand-name">Smart Sentinel Infrastructure</span>
        </span>
      </a>
      <div class="header-project-nav">
        <label for="project-select">PROJECT NAVIGATION</label>
        <select id="project-select" aria-label="Choose an SSI project">
          <option value="stock-guardpro">Stock-GuardPro</option>
          <option value="studio-content-box">Studio Content Box</option>
          <option value="auto-speed-monitoring-plus">Auto Speed Monitoring System PLUS</option>
        </select>
      </div>
    </div>
  </header>

  <main class="page-shell">
    <section class="intro-section" aria-labelledby="page-title">
      <p class="eyebrow">SMART SENTINEL INFRASTRUCTURE</p>
      <h1 id="page-title">SSI Implementation Sequence</h1>
      <p class="intro-copy">A visual index of SSI projects, procurement activity and the engineering records behind each project.</p>
    </section>

    <section class="portfolio-summary" aria-label="SSI portfolio summary">
      <div class="summary-item"><span>Projects registered</span><strong id="project-count">03</strong></div>
      <div class="summary-item"><span>Active planning</span><strong id="active-count">01</strong></div>
      <div class="summary-item"><span>Awaiting definition</span><strong id="awaiting-count">02</strong></div>
      <div class="summary-item"><span>Recorded expenditure</span><strong id="portfolio-spend">Not recorded</strong></div>
    </section>

    <section class="sequence-line" aria-label="Implementation stages">
      <span>Problem</span><b>›</b><span>Research</span><b>›</b><span>Architecture</span><b>›</b><span>Implementation</span><b>›</b><span>Verification</span><b>›</b><span>Deployment</span>
    </section>

    <section class="project-workspace" aria-labelledby="project-title">
      <article class="project-shell" id="project-shell">
        <header class="project-heading">
          <div class="project-heading-meta">
            <span class="project-code" id="project-code">SSI / PROJECT 01</span>
            <span class="status-pill status-active" id="project-status">Active planning</span>
          </div>
          <h2 id="project-title">Stock-GuardPro</h2>
          <p class="project-description" id="project-description">Intelligent shelf monitoring and inventory awareness.</p>
          <a class="repository-link is-unavailable" id="repository-link" aria-disabled="true" tabindex="-1">Project repository link pending</a>
        </header>

        <section class="visual-section" aria-label="Project visual gallery">
          <div class="section-heading-row">
            <div>
              <p class="eyebrow">PROJECT VISUALS</p>
              <h3>Project gallery</h3>
            </div>
            <span class="gallery-counter" id="gallery-counter">0 visuals</span>
          </div>
          <div class="gallery-frame" id="gallery-frame" aria-live="polite">
            <div class="gallery-empty" id="gallery-empty">
              <div class="empty-visual">
                <span class="empty-visual-kicker">PROJECT VISUALS</span>
                <strong>Photographs · Diagrams · Review footage</strong>
                <p>One visual appears at a time. The gallery will display project photographs, diagrams and videos as media is added.</p>
              </div>
            </div>
            <div class="gallery-track" id="gallery-track" hidden></div>
            <button class="gallery-control gallery-prev" id="gallery-prev" type="button" aria-label="Previous visuals" hidden>‹</button>
            <button class="gallery-control gallery-next" id="gallery-next" type="button" aria-label="Next visuals" hidden>›</button>
          </div>
          <div class="gallery-footer">
            <div class="gallery-dots" id="gallery-dots" aria-label="Choose gallery position"></div>
            <span class="gallery-hint" id="gallery-hint">Visual records pending</span>
          </div>
        </section>

        <section class="resource-review" aria-labelledby="resource-title">
          <div class="section-heading-row resource-heading">
            <div>
              <p class="eyebrow">PROCUREMENT & INVESTMENT</p>
              <h3 id="resource-title">Procurement & Investment Tracker</h3>
            </div>
            <span class="component-count" id="component-count">3 component types</span>
          </div>

          <p class="tracker-intro">Track each selected component from purchase pending to purchased. Update the component record in <code>script.js</code> when a purchase is confirmed.</p>

          <div class="table-scroll">
            <table class="bom-table">
              <thead>
                <tr>
                  <th scope="col">Component</th>
                  <th scope="col">Quantity</th>
                  <th scope="col">Unit price</th>
                  <th scope="col">Subtotal</th>
                  <th scope="col" class="status-column">Purchase pending</th>
                  <th scope="col" class="status-column">Purchased</th>
                </tr>
              </thead>
              <tbody id="bom-preview-body">
                <tr><td colspan="6">Loading component records…</td></tr>
              </tbody>
            </table>
          </div>

          <div class="procurement-totals" aria-label="Procurement cost summary">
            <div class="cost-line"><span>Component subtotal</span><strong id="component-subtotal">Pending</strong></div>
            <div class="cost-line"><span>Delivery charges</span><strong id="delivery-charge">Not confirmed</strong></div>
            <div class="cost-line cost-grand-total"><span>Total including delivery</span><strong id="procurement-total">Pending delivery cost</strong></div>
          </div>
          <div class="resource-summary">
            <span id="resource-note">Component prices are listing values. No purchase is confirmed yet.</span>
            <span id="purchase-summary">0 of 3 component types purchased</span>
          </div>
        </section>

        <section class="engineering-records" aria-labelledby="records-title">
          <div class="section-heading-row records-heading">
            <div>
              <p class="eyebrow">GITHUB DOCUMENTATION</p>
              <h3 id="records-title">Engineering records</h3>
              <p class="records-intro">Select a section to open its full project document in GitHub.</p>
            </div>
            <span class="record-count">01–09</span>
          </div>
          <ol class="document-links" id="document-links">
            <!-- The nine links are generated from the exact filenames in script.js. -->
          </ol>
          <p class="links-note" id="links-note">Engineering record links will load from the Stock-GuardPro repository.</p>
        </section>
      </article>
    </section>

    <footer class="site-footer">
      <span>Smart Sentinel Infrastructure · SSI Implementation Sequence</span>
      <span>Project summaries are visual indexes; detailed engineering records live in GitHub.</span>
    </footer>
  </main>
</body>
</html>
