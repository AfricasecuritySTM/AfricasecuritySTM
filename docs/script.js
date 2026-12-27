/*
 * SSI Implementation Sequence
 *
 * MAINTENANCE NOTES
 * 1. The dashboard is a visual index. Detailed engineering records remain in GitHub.
 * 2. Update component details and purchase status in the PROJECTS data below.
 * 3. To confirm a purchase, change purchaseStatus from "pending" to "purchased".
 * 4. Enter a deliveryCharge only when the delivery fee is confirmed.
 * 5. After editing, save and commit script.js to the AfricasecuritySTM repository.
 */

const DOCUMENT_SECTIONS = [
  { id: "01", title: "Project Overview & Purpose", file: "project-overview-and-purpose.md" },
  { id: "02", title: "Development Status & Milestones", file: "development-status-and-milestones.md" },
  { id: "03", title: "System Architecture & Design", file: "system-architecture-and-design.md" },
  { id: "04", title: "Technical Research & Decisions", file: "technical-research-and-decisions.md" },
  { id: "05", title: "Components & BOM", file: "components-and-bom.md" },
  { id: "06", title: "Implementation & Build Records", file: "implementation-and-build-records.md" },
  { id: "07", title: "Testing, Verification & Evidence", file: "testing-verification-and-evidence.md" },
  { id: "08", title: "Budget, Procurement & Cost Tracking", file: "budget-procurement-and-cost-tracking.md" },
  { id: "09", title: "Deployment & Operations", file: "deployment-and-operations.md" }
];

const PROJECTS = [
  {
    id: "stock-guardpro",
    code: "SSI / PROJECT 01",
    name: "Stock-GuardPro",
    status: "Active planning",
    statusType: "active",
    description: "Weight-based shelf monitoring and inventory awareness.",
    repositoryUrl: "https://github.com/AfricasecuritySTM/Stock-GuardPro",
     media: [
  {
    type: "image",
    src: "assets/images/stock-guardpro-konga-checkout.Jpg",
    alt: "Konga checkout screenshot showing Stock-GuardPro components",
    caption: "Stock-GuardPro — Konga checkout evidence"
  }
],
    components: [
      {
        name: "50kg Body Load Cell Weighing Sensor",
        quantity: 4,
        unitPrice: 2700,
        purchaseStatus: "pending"
      },
      {
        name: "ESP-32 WiFi+Bluetooth Development Board",
        quantity: 1,
        unitPrice: 9850,
        purchaseStatus: "pending"
      },
      {
        name: "Dual Channel HX711 Weighing Module",
        quantity: 1,
        unitPrice: 1850,
        purchaseStatus: "pending"
      }
    ],
    // Keep null until Konga or the delivery provider confirms the fee.
    deliveryCharge: null,
    deliveryPaid: false,
    resourceNote: "Items are identified and priced from the current Konga cart. Purchase has not yet been confirmed."
  },
  {
    id: "studio-content-box",
    code: "SSI / PROJECT 02",
    name: "Studio Content Box",
    status: "Selected for exploration",
    statusType: "planned",
    description: "A registered SSI project awaiting its problem definition and technical direction.",
    repositoryUrl: "",
    media: [],
    components: [],
    deliveryCharge: null,
    deliveryPaid: false,
    resourceNote: "Project requirements and component list have not yet been established."
  },
  {
    id: "auto-speed-monitoring-plus",
    code: "SSI / PROJECT 03",
    name: "Auto Speed Monitoring System PLUS",
    status: "Selected for exploration",
    statusType: "planned",
    description: "A registered SSI project awaiting its problem definition and technical direction.",
    repositoryUrl: "",
    media: [ 
      {
    type: "image",
    src: "assets/images/auto-speed-monitoring-plus.Jpg",
    alt: "Konga checkout screenshot showing auto-speed-monitoring-plus mvp1 components",
    caption: " — Konga checkout auto-speed-monitoring-plus mvp1 evidence"
  }
    ],
    components: [ 
      {
        name: "ESP-32 4MB PSRAM 2MP OV2640 cam model",
        quantity: 1,
        unitPrice: 13500,
        purchaseStatus: "pending"
      },
    ],
    deliveryCharge: null,
    deliveryPaid: false,
    resourceNote: "Item for a perticuler mvp is been identified and priced from the current Konga cart. Purchase has not yet been confirmed."
  }
];

const $ = (selector) => document.querySelector(selector);
let activeProject = PROJECTS[0];
let galleryIndex = 0;
let galleryTimer = null;

function formatCurrency(amount) {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0
  }).format(amount);
}

function renderPortfolioSummary() {
  const activeCount = PROJECTS.filter((project) => project.statusType === "active").length;
  const awaitingCount = PROJECTS.length - activeCount;
  const confirmedSpend = PROJECTS.reduce((projectTotal, project) => {
    const purchasedComponents = (project.components || []).reduce((componentTotal, component) => {
      if (component.purchaseStatus !== "purchased" || component.unitPrice == null) return componentTotal;
      return componentTotal + (Number(component.unitPrice) * Number(component.quantity));
    }, 0);
    const paidDelivery = project.deliveryPaid && project.deliveryCharge != null
      ? Number(project.deliveryCharge)
      : 0;
    return projectTotal + purchasedComponents + paidDelivery;
  }, 0);

  $("#project-count").textContent = String(PROJECTS.length).padStart(2, "0");
  $("#active-count").textContent = String(activeCount).padStart(2, "0");
  $("#awaiting-count").textContent = String(awaitingCount).padStart(2, "0");
  $("#portfolio-spend").textContent = confirmedSpend > 0
    ? formatCurrency(confirmedSpend)
    : "Not recorded";
}

function renderProject(projectId) {
  const project = PROJECTS.find((item) => item.id === projectId);
  if (!project) return;

  activeProject = project;
  galleryIndex = 0;
  window.clearInterval(galleryTimer);

  $("#project-code").textContent = project.code;
  $("#project-status").textContent = project.status;
  $("#project-status").className = `status-pill ${project.statusType === "active" ? "status-active" : "status-planned"}`;
  $("#project-title").textContent = project.name;
  $("#project-description").textContent = project.description;

  renderRepositoryLink(project.repositoryUrl);
  renderGallery(project.media || []);
  renderComponents(project.components || [], project.resourceNote || "Resource information has not yet been established.", project.deliveryCharge);
  renderDocumentLinks(project.repositoryUrl);
}

function renderRepositoryLink(repositoryUrl) {
  const link = $("#repository-link");

  if (repositoryUrl && /^https:\/\/github\.com\//i.test(repositoryUrl)) {
    link.href = repositoryUrl.replace(/\/$/, "");
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.removeAttribute("aria-disabled");
    link.removeAttribute("tabindex");
    link.classList.remove("is-unavailable");
    link.textContent = "Open project repository ↗";
    return;
  }

  link.removeAttribute("href");
  link.removeAttribute("target");
  link.setAttribute("aria-disabled", "true");
  link.setAttribute("tabindex", "-1");
  link.classList.add("is-unavailable");
  link.textContent = "Project repository link pending";
}

function getMediaKind(item) {
  const type = String(item?.type || "image").toLowerCase();
  if (type === "video") return "Review footage";
  if (type === "diagram") return "Diagram";
  return "Photograph";
}

function createGallerySlot(item, fallbackIndex, direction = "next", animate = true) {
  const slot = document.createElement("div");
  slot.className = `gallery-slot${animate ? (direction === "previous" ? " is-entering-from-left" : " is-entering-from-right") : ""}`;

  if (!item) {
    slot.innerHTML = '<div class="media-fallback"><strong>Project visual unavailable</strong><span>Check the media file path.</span></div>';
    return slot;
  }

  const mediaKind = getMediaKind(item);
  const mediaType = String(item.type || "image").toLowerCase();

  if (mediaType === "video") {
    const video = document.createElement("video");
    video.src = item.src;
    video.controls = true;
    video.playsInline = true;
    video.preload = "metadata";
    video.setAttribute("aria-label", item.alt || item.caption || "Project review footage");
    video.addEventListener("play", () => window.clearInterval(galleryTimer));
    video.addEventListener("pause", () => {
      if (!video.ended) restartGalleryTimer();
    });
    video.addEventListener("ended", restartGalleryTimer);
    slot.appendChild(video);
  } else {
    const image = document.createElement("img");
    image.src = item.src;
    image.alt = item.alt || item.caption || `${activeProject.name} ${mediaKind.toLowerCase()} ${fallbackIndex + 1}`;
    image.loading = "eager";
    image.addEventListener("error", () => {
      slot.innerHTML = '<div class="media-fallback"><strong>Visual could not be loaded</strong><span>Check that the asset exists at the configured path.</span></div>';
    }, { once: true });
    slot.appendChild(image);
  }

  const kind = document.createElement("span");
  kind.className = "gallery-kind-label";
  kind.textContent = mediaKind;
  slot.appendChild(kind);

  if (item.caption) {
    const caption = document.createElement("span");
    caption.className = "gallery-slot-caption";
    caption.textContent = item.caption;
    slot.appendChild(caption);
  }

  return slot;
}

function renderGallery(media) {
  const empty = $("#gallery-empty");
  const track = $("#gallery-track");
  const previous = $("#gallery-prev");
  const next = $("#gallery-next");
  const dots = $("#gallery-dots");
  const counter = $("#gallery-counter");
  const hint = $("#gallery-hint");

  window.clearInterval(galleryTimer);
  dots.innerHTML = "";
  track.innerHTML = "";

  if (media.length === 0) {
    empty.hidden = false;
    track.hidden = true;
    previous.hidden = true;
    next.hidden = true;
    counter.textContent = "No visuals yet";
    hint.textContent = "Photographs, diagrams and review footage will share this space.";
    return;
  }

  empty.hidden = true;
  track.hidden = false;
  previous.hidden = media.length <= 1;
  next.hidden = media.length <= 1;
  counter.textContent = `1 / ${media.length}`;
  hint.textContent = "One visual at a time · Photographs, diagrams and videos";

  media.forEach((item, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "gallery-dot";
    dot.setAttribute("aria-label", `Show visual ${index + 1}: ${getMediaKind(item)}`);
    dot.addEventListener("click", () => {
      const direction = index < galleryIndex ? "previous" : "next";
      galleryIndex = index;
      paintGalleryItem(media, direction);
      restartGalleryTimer();
    });
    dots.appendChild(dot);
  });

  paintGalleryItem(media, "next", false);
  restartGalleryTimer();
}

function paintGalleryItem(media, direction = "next", animate = true) {
  const track = $("#gallery-track");
  track.innerHTML = "";
  track.appendChild(createGallerySlot(media[galleryIndex], galleryIndex, direction, animate));
  $("#gallery-counter").textContent = `${galleryIndex + 1} / ${media.length}`;

  $("#gallery-dots").querySelectorAll(".gallery-dot").forEach((dot, index) => {
    dot.setAttribute("aria-current", index === galleryIndex ? "true" : "false");
  });
}

function moveGallery(direction) {
  const media = activeProject.media || [];
  if (media.length <= 1) return;

  galleryIndex = (galleryIndex + direction + media.length) % media.length;
  paintGalleryItem(media, direction > 0 ? "next" : "previous");
  restartGalleryTimer();
}

function restartGalleryTimer() {
  window.clearInterval(galleryTimer);
  const media = activeProject.media || [];
  if (media.length <= 1) return;

  const visibleVideo = $("#gallery-track").querySelector("video");
  if (visibleVideo && !visibleVideo.paused) return;

  galleryTimer = window.setInterval(() => {
    const video = $("#gallery-track").querySelector("video");
    if (video && !video.paused) return;

    galleryIndex = (galleryIndex + 1) % media.length;
    paintGalleryItem(media, "next");
    restartGalleryTimer();
  }, 6500);
}

function createPurchaseIndicator(isActive, activeLabel, inactiveLabel) {
  const indicator = document.createElement("span");
  indicator.className = `purchase-indicator ${isActive ? "is-current" : "is-inactive"}`;
  indicator.textContent = isActive ? "✓" : "—";
  indicator.setAttribute("aria-label", isActive ? activeLabel : inactiveLabel);
  indicator.title = isActive ? activeLabel : inactiveLabel;
  return indicator;
}

function renderComponents(components, note, deliveryCharge) {
  const body = $("#bom-preview-body");
  const count = $("#component-count");
  const noteElement = $("#resource-note");
  const purchaseSummary = $("#purchase-summary");
  const componentSubtotalElement = $("#component-subtotal");
  const deliveryElement = $("#delivery-charge");
  const totalElement = $("#procurement-total");

  body.innerHTML = "";

  if (components.length === 0) {
    body.innerHTML = '<tr><td colspan="6" class="empty-table-cell">Component requirements have not yet been recorded.</td></tr>';
    count.textContent = "Not established";
    noteElement.textContent = note;
    purchaseSummary.textContent = "No component purchase records";
    componentSubtotalElement.textContent = "Not established";
    deliveryElement.textContent = "Not established";
    totalElement.textContent = "Not established";
    return;
  }

  let componentSubtotal = 0;
  let allPricesKnown = true;
  let purchasedCount = 0;

  components.forEach((component) => {
    const row = document.createElement("tr");
    const lineSubtotal = component.unitPrice == null
      ? null
      : Number(component.unitPrice) * Number(component.quantity);

    if (lineSubtotal == null || !Number.isFinite(lineSubtotal)) {
      allPricesKnown = false;
    } else {
      componentSubtotal += lineSubtotal;
    }

    const isPurchased = component.purchaseStatus === "purchased";
    if (isPurchased) purchasedCount += 1;

    const nameCell = document.createElement("td");
    nameCell.className = "component-name";
    nameCell.textContent = component.name;

    const quantityCell = document.createElement("td");
    quantityCell.className = "numeric-cell";
    quantityCell.textContent = String(component.quantity);

    const unitPriceCell = document.createElement("td");
    unitPriceCell.className = "numeric-cell";
    unitPriceCell.textContent = component.unitPrice == null ? "Pending" : formatCurrency(component.unitPrice);

    const subtotalCell = document.createElement("td");
    subtotalCell.className = "numeric-cell subtotal-cell";
    subtotalCell.textContent = lineSubtotal == null ? "Pending" : formatCurrency(lineSubtotal);

    const pendingCell = document.createElement("td");
    pendingCell.className = "status-cell";
    pendingCell.appendChild(createPurchaseIndicator(!isPurchased, "Purchase pending", "Not pending"));

    const purchasedCell = document.createElement("td");
    purchasedCell.className = "status-cell";
    purchasedCell.appendChild(createPurchaseIndicator(isPurchased, "Purchased", "Not yet purchased"));

    row.append(nameCell, quantityCell, unitPriceCell, subtotalCell, pendingCell, purchasedCell);
    body.appendChild(row);
  });

  const purchasedTypes = purchasedCount;
  count.textContent = `${components.length} component ${components.length === 1 ? "type" : "types"}`;
  noteElement.textContent = note;
  purchaseSummary.textContent = `${purchasedTypes} of ${components.length} component types purchased`;
  componentSubtotalElement.textContent = allPricesKnown ? formatCurrency(componentSubtotal) : "Pending prices";
  deliveryElement.textContent = deliveryCharge == null ? "Not confirmed" : formatCurrency(deliveryCharge);

  if (!allPricesKnown) {
    totalElement.textContent = "Pending component prices";
  } else if (deliveryCharge == null) {
    totalElement.textContent = "Pending delivery cost";
  } else {
    totalElement.textContent = formatCurrency(componentSubtotal + Number(deliveryCharge));
  }
}

function buildDocumentUrl(repositoryUrl, fileName) {
  if (!repositoryUrl || !/^https:\/\/github\.com\//i.test(repositoryUrl)) return "";
  const cleanRepoUrl = repositoryUrl.replace(/\/$/, "");
  return `${cleanRepoUrl}/blob/main/docs/${encodeURIComponent(fileName)}`;
}

function renderDocumentLinks(repositoryUrl) {
  const host = $("#document-links");
  const note = $("#links-note");
  host.innerHTML = "";
  let activeLinks = 0;

  DOCUMENT_SECTIONS.forEach((section) => {
    const url = buildDocumentUrl(repositoryUrl, section.file);
    const row = document.createElement("li");
    row.className = "document-link-row";

    const number = document.createElement("span");
    number.className = "document-number";
    number.textContent = section.id;

    const link = document.createElement("a");
    link.className = `document-link${url ? "" : " is-unavailable"}`;
    link.textContent = section.title;

    if (url) {
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      activeLinks += 1;
      const mark = document.createElement("span");
      mark.className = "external-mark";
      mark.textContent = "↗";
      link.appendChild(mark);
    } else {
      link.setAttribute("aria-disabled", "true");
      link.tabIndex = -1;
      const state = document.createElement("span");
      state.className = "document-link-status";
      state.textContent = "Link pending";
      link.appendChild(state);
    }

    row.append(number, link);
    host.appendChild(row);
  });

  note.textContent = activeLinks === DOCUMENT_SECTIONS.length
    ? "All nine engineering records link to the exact filenames in the Stock-GuardPro GitHub repository."
    : "Section links will activate when the project repository URL is confirmed.";
}

function initProjectNavigation() {
  $("#project-select").addEventListener("change", (event) => {
    renderProject(event.target.value);
  });
}

function initGalleryControls() {
  $("#gallery-prev").addEventListener("click", () => moveGallery(-1));
  $("#gallery-next").addEventListener("click", () => moveGallery(1));
}

document.addEventListener("DOMContentLoaded", () => {
  renderPortfolioSummary();
  initProjectNavigation();
  initGalleryControls();
  renderProject(PROJECTS[0].id);
});
