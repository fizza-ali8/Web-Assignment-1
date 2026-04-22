function getChartThemeColor() {
  return document.body.classList.contains("dark") ? "#cbd5e1" : "#475569";
}

function renderDashboardChart() {
  const canvas = document.getElementById("salesChart");
  if (!canvas || typeof Chart === "undefined") return;
  const textColor = getChartThemeColor();

  // eslint-disable-next-line no-new
  new Chart(canvas, {
    type: "bar",
    data: {
      labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      datasets: [
        {
          label: "Orders",
          data: [18, 25, 14, 30, 21, 27, 19],
          backgroundColor: [
            "rgba(79, 70, 229, 0.9)",
            "rgba(67, 56, 202, 0.84)",
            "rgba(6, 182, 212, 0.86)",
            "rgba(14, 116, 144, 0.82)",
            "rgba(79, 70, 229, 0.76)",
            "rgba(6, 182, 212, 0.72)",
            "rgba(67, 56, 202, 0.82)",
          ],
          borderRadius: 8,
        },
      ],
    },
    options: {
      responsive: true,
      plugins: {
        tooltip: { mode: "index", intersect: false },
        legend: { labels: { color: textColor } },
      },
      scales: {
        x: { ticks: { color: textColor }, grid: { color: "rgba(148, 163, 184, 0.2)" } },
        y: { ticks: { color: textColor }, grid: { color: "rgba(148, 163, 184, 0.2)" } },
      },
    },
  });
}

function initDashboard() {
  AppShell.initProtectedPage("dashboard.html");
  const users = StorageUtil.read(StorageUtil.KEYS.users, []);
  const products = StorageUtil.read(StorageUtil.KEYS.products, []);
  const totalOrders = products.reduce((acc, product) => acc + product.quantity, 0);
  const revenue = products.reduce((acc, product) => acc + product.price * product.quantity, 0);

  document.getElementById("totalUsers").textContent = users.length;
  document.getElementById("totalOrders").textContent = totalOrders;
  document.getElementById("totalRevenue").textContent = `PKR ${revenue.toLocaleString()}`;

  renderDashboardChart();
}

window.addEventListener("DOMContentLoaded", initDashboard);
