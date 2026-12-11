const API_BASE = "http://127.0.0.1:8080";

const $ = (selector) => document.querySelector(selector);

const overviewSection = $("#overviewSection");
const enquiriesSection = $("#enquiriesSection");
const pageTitle = $("#pageTitle");

const recentEnquiries = $("#recentEnquiries");
const enquiriesTable = $("#enquiriesTable");

const searchInput = $("#enquirySearch");
const statusFilter = $("#statusFilter");

const enquiryModal = $("#enquiryModal");
const enquiryDetails = $("#enquiryDetails");

const dashboardMessage = $("#dashboardMessage");

let csrfToken = "";
let enquiries = [];
let selectedEnquiry = null;

// Escape values before inserting them into HTML
function escapeHTML(value) {
  return String(value ?? "").replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;",
      })[character],
  );
}

// API request helper
async function apiRequest(endpoint, options = {}) {
  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    credentials: "include",
    headers: {
      ...(options.headers || {}),
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      ...(options.method && options.method !== "GET"
        ? { "X-XSRF-TOKEN": csrfToken }
        : {}),
    },
  });

  if (response.status === 401) {
    window.location.href = "index.html";
    throw new Error("Your session has expired. Please sign in again.");
  }

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || `Request failed (${response.status}).`);
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

// Load CSRF token
async function loadCsrfToken() {
  const response = await fetch(`${API_BASE}/api/admin/csrf`, {
    credentials: "include",
  });

  if (!response.ok) {
    throw new Error("Unable to establish a secure connection.");
  }

  const data = await response.json();
  csrfToken = data.token;
}

// Verify admin session
async function checkAdminSession() {
  const data = await apiRequest("/api/admin/me");

  if (!data.authenticated) {
    window.location.href = "index.html";
    return false;
  }

  $("#adminName").textContent = data.username || "Administrator";

  return true;
}

// Format date
function formatDate(dateValue) {
  if (!dateValue) return "—";

  const date = new Date(dateValue);

  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

// Format status
function statusBadge(status) {
  const validStatuses = ["NEW", "CONTACTED", "COMPLETED"];
  const value = validStatuses.includes(status) ? status : "NEW";

  return `
        <span class="status-badge status-${value.toLowerCase()}">
            ${value}
        </span>
    `;
}

// Show notification
function showMessage(message) {
  dashboardMessage.textContent = message;
  dashboardMessage.classList.add("show");

  setTimeout(() => {
    dashboardMessage.classList.remove("show");
  }, 3000);
}

// Switch dashboard sections
function showSection(section) {
  const showOverview = section === "overview";

  overviewSection.hidden = !showOverview;
  enquiriesSection.hidden = showOverview;

  pageTitle.textContent = showOverview ? "Overview" : "Enquiries";

  document.querySelectorAll("[data-section]").forEach((button) => {
    button.classList.toggle("active", button.dataset.section === section);
  });

  if (!showOverview) {
    renderEnquiries();
  }
}

document.querySelectorAll("[data-section]").forEach((button) => {
  button.addEventListener("click", () => {
    showSection(button.dataset.section);
  });
});

// Dashboard statistics
function updateStatistics() {
  const total = enquiries.length;

  const newCount = enquiries.filter((item) => item.status === "NEW").length;

  const contactedCount = enquiries.filter(
    (item) => item.status === "CONTACTED",
  ).length;

  const completedCount = enquiries.filter(
    (item) => item.status === "COMPLETED",
  ).length;

  $("#totalEnquiries").textContent = total;
  $("#newEnquiries").textContent = newCount;
  $("#contactedEnquiries").textContent = contactedCount;
  $("#completedEnquiries").textContent = completedCount;

  $("#sidebarEnquiryCount").textContent = newCount;
  $("#enquiryCount").textContent =
    `${total} ${total === 1 ? "enquiry" : "enquiries"}`;
}

// Recent enquiries
function renderRecentEnquiries() {
  const latest = [...enquiries]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  if (!latest.length) {
    recentEnquiries.innerHTML = `
            <tr>
                <td colspan="4" class="table-message">
                    No enquiries received yet.
                </td>
            </tr>
        `;
    return;
  }

  recentEnquiries.innerHTML = latest
    .map(
      (item) => `
        <tr>
            <td>${escapeHTML(item.name)}</td>
            <td>${escapeHTML(item.residence || "—")}</td>
            <td>${formatDate(item.createdAt)}</td>
            <td>${statusBadge(item.status)}</td>
        </tr>
    `,
    )
    .join("");
}

// All enquiries
function renderEnquiries() {
  const search = searchInput.value.trim().toLowerCase();
  const status = statusFilter.value;

  const filtered = enquiries.filter((item) => {
    const matchesStatus = status === "ALL" || item.status === status;

    const searchableText = [
      item.name,
      item.email,
      item.phone,
      item.residence,
      item.message,
    ]
      .join(" ")
      .toLowerCase();

    return matchesStatus && searchableText.includes(search);
  });

  if (!filtered.length) {
    enquiriesTable.innerHTML = `
            <tr>
                <td colspan="6" class="table-message">
                    No matching enquiries found.
                </td>
            </tr>
        `;
    return;
  }

  enquiriesTable.innerHTML = filtered
    .map(
      (item) => `
        <tr>
            <td>${escapeHTML(item.name)}</td>
            <td>${escapeHTML(item.residence || "—")}</td>
            <td>${escapeHTML(item.phone || "—")}</td>
            <td>${formatDate(item.createdAt)}</td>
            <td>${statusBadge(item.status)}</td>
            <td>
                <button
                    class="action-button"
                    data-view-id="${escapeHTML(item.id)}"
                >
                    View details
                </button>
            </td>
        </tr>
    `,
    )
    .join("");
}

// Search and status filter
searchInput.addEventListener("input", renderEnquiries);
statusFilter.addEventListener("change", renderEnquiries);

// Open enquiry details
enquiriesTable.addEventListener("click", (event) => {
  const button = event.target.closest("[data-view-id]");

  if (!button) return;

  const enquiry = enquiries.find(
    (item) => String(item.id) === button.dataset.viewId,
  );

  if (enquiry) {
    openEnquiry(enquiry);
  }
});

function openEnquiry(item) {
  selectedEnquiry = item;

  enquiryDetails.innerHTML = `
        <div class="detail-item">
            <span>CLIENT NAME</span>
            <strong>${escapeHTML(item.name)}</strong>
        </div>

        <div class="detail-item">
            <span>EMAIL ADDRESS</span>
            <strong>${escapeHTML(item.email)}</strong>
        </div>

        <div class="detail-item">
            <span>PHONE NUMBER</span>
            <strong>${escapeHTML(item.phone || "—")}</strong>
        </div>

        <div class="detail-item">
            <span>RESIDENCE</span>
            <strong>${escapeHTML(item.residence || "—")}</strong>
        </div>

        <div class="detail-item">
            <span>SUBMITTED ON</span>
            <strong>${formatDate(item.createdAt)}</strong>
        </div>

        <div class="detail-item">
            <span>MESSAGE</span>
            <p>${escapeHTML(item.message || "No message provided.")}</p>
        </div>

        <div class="detail-item">
            <span>CURRENT STATUS</span>
            ${statusBadge(item.status)}
        </div>

        <div class="detail-actions">
            <select id="newEnquiryStatus">
                <option value="NEW" ${item.status === "NEW" ? "selected" : ""}>
                    New
                </option>
                <option value="CONTACTED" ${item.status === "CONTACTED" ? "selected" : ""}>
                    Contacted
                </option>
                <option value="COMPLETED" ${item.status === "COMPLETED" ? "selected" : ""}>
                    Completed
                </option>
            </select>

            <button id="updateStatusButton">
                Update status
            </button>
        </div>
    `;

  enquiryModal.hidden = false;
  document.body.style.overflow = "hidden";

  $("#updateStatusButton").addEventListener("click", updateEnquiryStatus);
}

// Close enquiry details
function closeEnquiry() {
  enquiryModal.hidden = true;
  document.body.style.overflow = "";
  selectedEnquiry = null;
}

$("#closeModal").addEventListener("click", closeEnquiry);

enquiryModal.addEventListener("click", (event) => {
  if (event.target.hasAttribute("data-close-modal")) {
    closeEnquiry();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !enquiryModal.hidden) {
    closeEnquiry();
  }
});

// Update enquiry status
async function updateEnquiryStatus() {
  if (!selectedEnquiry) return;

  const newStatus = $("#newEnquiryStatus").value;
  const button = $("#updateStatusButton");

  button.disabled = true;
  button.textContent = "Updating...";

  try {
    await apiRequest(`/api/enquiries/${selectedEnquiry.id}/status`, {
      method: "PATCH",
      body: JSON.stringify({
        status: newStatus,
      }),
    });

    selectedEnquiry.status = newStatus;

    const index = enquiries.findIndex((item) => item.id === selectedEnquiry.id);

    if (index !== -1) {
      enquiries[index].status = newStatus;
    }

    closeEnquiry();
    updateStatistics();
    renderRecentEnquiries();
    renderEnquiries();

    showMessage("Enquiry status updated successfully.");
  } catch (error) {
    showMessage(error.message);
  } finally {
    if (button.isConnected) {
      button.disabled = false;
      button.textContent = "Update status";
    }
  }
}

// Load enquiries
async function loadEnquiries() {
  enquiries = await apiRequest("/api/enquiries");

  updateStatistics();
  renderRecentEnquiries();
  renderEnquiries();
}

// Logout
$("#logoutButton").addEventListener("click", async () => {
  const button = $("#logoutButton");

  button.disabled = true;

  try {
    await apiRequest("/api/admin/logout", {
      method: "POST",
    });

    window.location.href = "index.html";
  } catch (error) {
    showMessage(error.message);
    button.disabled = false;
  }
});

// Initialize dashboard
async function initializeDashboard() {
  $("#currentDate").textContent = new Date().toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  try {
    await loadCsrfToken();

    const authenticated = await checkAdminSession();

    if (!authenticated) return;

    await loadEnquiries();
  } catch (error) {
    console.error("Dashboard error:", error);

    recentEnquiries.innerHTML = `
            <tr>
                <td colspan="4" class="table-message">
                    Unable to load dashboard data.
                </td>
            </tr>
        `;

    enquiriesTable.innerHTML = `
            <tr>
                <td colspan="6" class="table-message">
                    Unable to load enquiries.
                </td>
            </tr>
        `;

    showMessage(error.message);
  }
}

initializeDashboard();
