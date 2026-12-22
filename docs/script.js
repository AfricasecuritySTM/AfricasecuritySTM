/*
 * SSI Implementation Sequence — compact dashboard
 *
 * Update the CONFIG section when GitHub destinations, prices or media are confirmed.
 * This dashboard is a visual index. Detailed project progress belongs in GitHub documents.
 */

const DOCUMENT_SECTIONS = [
  { id: "01", title: "Project Overview & Purpose", file: "01-project-overview-and-purpose.md" },
  { id: "02", title: "Development Status & Milestones", file: "02-development-status-and-milestones.md" },
  { id: "03", title: "System Architecture & Design", file: "03-system-architecture-and-design.md" },
  { id: "04", title: "Technical Research & Decisions", file: "04-technical-research-and-decisions.md" },
  { id: "05", title: "Components & Bill of Materials", file: "05-components-and-bom.md" },
  { id: "06", title: "Implementation & Build Records", file: "06-implementation-and-build-records.md" },
  { id: "07", title: "Testing, Verification & Evidence", file: "07-testing-verification-and-evidence.md" },
  { id: "08", title: "Budget, Procurement & Cost Tracking", file: "08-budget-procurement-and-cost-tracking.md" },
  { id: "09", title: "Deployment & Operations", file: "09-deployment-and-operations.md" }
];

// CONFIG: add exact GitHub repository URLs only after confirming each destination.
const PROJECTS = [
  {
  id: "stock-guardpro",
  code: "SSI / PROJECT 01",
  name: "Stock-GuardPro",
  status: "Active planning",
  statusType: "active",
  description: "Weight-based shelf monitoring and inventory awareness.",
  repositoryUrl: "https://github.com/AfricasecuritySTM/Stock-GuardPro",
  documentsReady: false,
  media: [],
  components: [
    {
      name: "Half-bridge load-cell sensor",
      quantity: 4,
      orderedQuantity: 1,
      unitPrice: 2500
    },
    {
      name: "ESP32 development board",
      quantity: 1,
      orderedQuantity: 0,
      unitPrice: null
    },
    {
      name: "HX711 amplifier module",
      quantity: 1,
      orderedQuantity: 1,
      unitPrice: null
    }
  ],
  resourceNote: "One load cell and one HX711 ordered. ESP32 not yet ordered. Load-cell price is a reported listing price; actual expenditure is not recorded.",
  actualExpenditure: null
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
    resourceNote: "Project requirements and component list have not yet been established.",
    actualExpenditure: null
  },
  {
    id: "auto-speed-monitoring-plus",
    code: "SSI / PROJECT 03",
    name: "Auto Speed Monitoring System PLUS",
    status: "Selected for exploration",
    statusType: "planned",
    description: "A registered SSI project awaiting its problem definition and technical direction.",
    repositoryUrl: "",
    media: [],
    components: [],
    resourceNote: "Project requirements and component list have not yet been established.",
    actualExpenditure: null
  }
];

const $ = (selector) => document.querySelector(selector);
let activeProject = PROJECTS[0];
let galleryIndex = 0;
let galleryTimer = null;

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function formatCurrency(amount) {
  return new Intl.NumberFormat("en-NG", {
    style: "currency", currency: "NGN", maximumFractionDigits: 2
  }).format(amount);
}

function renderPortfolioSummary() {
  const activeCount = PROJECTS.filter((project) => project.statusType === "active").length;
  const awaitingCount = PROJECTS.length - activeCount;
  const confirmedSpend = PROJECTS.reduce((sum, project) => sum + (Number(project.actualExpenditure) || 0), 0);

  $("#project-count").textContent = String(PROJECTS.length).padStart(2, "0");
  $("#active-count").textContent = String(activeCount).padStart(2, "0");
  $("#awaiting-count").textContent = String(awaitingCount).padStart(2, "0");
  $("#portfolio-spend").textContent = confirmedSpend > 0 ? formatCurrency(confirmedSpend) : "Not recorded";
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

  renderDocumentLinks(
  project.documentsReady ? project.repositoryUrl : ""
);
  renderGallery(project.media || []);
  renderComponents(project.components || [], project.resourceNote || "Resource information has not yet been established.");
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
  } else {
    link.removeAttribute("href");
    link.removeAttribute("target");
    link.setAttribute("aria-disabled", "true");
    link.setAttribute("tabindex", "-1");
    link.classList.add("is-unavailable");
    link.textContent = "Project repository link pending";
  }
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
  const item = media[galleryIndex];
  track.appendChild(createGallerySlot(item, galleryIndex, direction, animate));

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

  // Keep a video visible while it is playing; continue the gallery after it ends.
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

function renderComponents(components, note) {
  const body = $("#bom-preview-body");
  const count = $("#component-count");
  const noteElement = $("#resource-note");
  const totalElement = $("#resource-total");
  body.innerHTML = "";

  if (components.length === 0) {
    body.innerHTML = '<tr><td colspan="3">Requirements not yet recorded.</td></tr>';
    count.textContent = "Not established";
    noteElement.textContent = note;
    totalElement.textContent = "Estimated total: Pending";
    return;
  }

  let estimatedTotal = 0;
  let hasCompletePrices = true;

  components.forEach((component) => {
    const row = document.createElement("tr");
    const priceText = component.unitPrice == null ? "Pending" : formatCurrency(component.unitPrice);
    if (component.unitPrice == null) {
      hasCompletePrices = false;
    } else {
      estimatedTotal += Number(component.unitPrice) * Number(component.quantity);
    }

    const nameCell = document.createElement("td");
    nameCell.textContent = component.name;
    const quantityCell = document.createElement("td");
    quantityCell.textContent = String(component.quantity);
    const priceCell = document.createElement("td");
    priceCell.textContent = priceText;
    row.append(nameCell, quantityCell, priceCell);
    body.appendChild(row);
  });

  count.textContent = `${components.length} item ${components.length === 1 ? "type" : "types"}`;
  noteElement.textContent = note;
  totalElement.textContent = hasCompletePrices
    ? `Estimated total: ${formatCurrency(estimatedTotal)}`
    : "Estimated total: Pending prices";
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
    ? "All nine documentation destinations are linked to this project's GitHub repository."
    : "Section names are prepared. Direct links will activate when the confirmed repository URL and matching document files are in place.";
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
