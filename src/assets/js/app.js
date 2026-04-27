function renderSidebar(activePage) {
  const sidebar = document.getElementById("sidebarNav");
  if (!sidebar) return;

  const links = [
    { href: "dashboard.html", label: "Dashboard", meta: "Overview" },
    { href: "users.html", label: "Users", meta: "Team" },
    { href: "products.html", label: "Products", meta: "Inventory" },
    { href: "analytics.html", label: "Analytics", meta: "Reports" },
    { href: "notifications.html", label: "Notifications", meta: "Alerts" },
    { href: "settings.html", label: "Settings", meta: "Preferences" },
  ];

  const activeLabel = links.find((link) => link.href === activePage)?.label || "Dashboard";

  sidebar.innerHTML = links
    .map(
      (link) =>
        `<a class="side-link ${activePage === link.href ? "active" : ""}" href="${link.href}">
          <span class="side-link-title">${link.label}</span>
          <span class="side-link-meta">${link.meta}</span>
        </a>`
    )
    .join("");

  const pageTitle = document.getElementById("topbarPageTitle");
  if (pageTitle) pageTitle.textContent = activeLabel;
}

function initTopbar() {
  const logoutBtn = document.getElementById("logoutBtn");
  const userEmail = document.getElementById("topbarUserEmail");
  const todayDate = document.getElementById("topbarDate");
  const notificationCount = document.getElementById("topbarNotificationCount");
  const account = StorageUtil.read(StorageUtil.KEYS.account, { email: "admin@demo.com" });
  const notifications = StorageUtil.read(StorageUtil.KEYS.notifications, []);
  const unreadCount = notifications.filter((item) => !item.read).length;

  if (userEmail) userEmail.textContent = account.email;
  if (todayDate) {
    const now = new Date();
    todayDate.textContent = now.toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  }
  if (notificationCount) notificationCount.textContent = unreadCount;
  if (logoutBtn) logoutBtn.addEventListener("click", AuthUtil.logout);
}

function applyDarkMode() {
  const settings = StorageUtil.read(StorageUtil.KEYS.settings, { darkMode: false });
  document.body.classList.toggle("dark", !!settings.darkMode);
}

function initProtectedPage(activePage) {
  StorageUtil.seedData();
  AuthUtil.requireAuth();
  applyDarkMode();
  renderSidebar(activePage);
  initTopbar();

  const mobileToggle = document.getElementById("mobileNavToggle");
  if (mobileToggle) {
    mobileToggle.addEventListener("click", () => {
      document.body.classList.toggle("sidebar-open");
    });
  }

  document.addEventListener("click", (event) => {
    if (!document.body.classList.contains("sidebar-open")) return;
    if (window.innerWidth > 980) return;
    const target = event.target;
    if (!(target instanceof Element)) return;
    if (target.closest(".sidebar") || target.closest("#mobileNavToggle")) return;
    document.body.classList.remove("sidebar-open");
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 980) {
      document.body.classList.remove("sidebar-open");
    }
  });
}

window.AppShell = { initProtectedPage, applyDarkMode };
