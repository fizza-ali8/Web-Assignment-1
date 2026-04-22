function getChartThemeColor() {
  return document.body.classList.contains("dark") ? "#cbd5e1" : "#475569";
}

function renderAnalyticsCharts() {
  if (typeof Chart === "undefined") return;
  const textColor = getChartThemeColor();

  const lineCanvas = document.getElementById("trafficChart");
  const pieCanvas = document.getElementById("channelChart");
  if (!lineCanvas || !pieCanvas) return;

  // eslint-disable-next-line no-new
  new Chart(lineCanvas, {
    type: "line",
    data: {
      labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      datasets: [
        {
          label: "Visitors",
          data: [40, 60, 55, 70, 85, 65, 90],
          borderColor: "#4f46e5",
          backgroundColor: "rgba(79, 70, 229, 0.18)",
          pointBackgroundColor: "#06b6d4",
          pointRadius: 3,
          tension: 0.35,
          fill: true,
        },
      ],
    },
    options: {
      responsive: true,
      plugins: {
        legend: { labels: { color: textColor } },
      },
      scales: {
        x: { ticks: { color: textColor }, grid: { color: "rgba(148, 163, 184, 0.2)" } },
        y: { ticks: { color: textColor }, grid: { color: "rgba(148, 163, 184, 0.2)" } },
      },
    },
  });

  // eslint-disable-next-line no-new
  new Chart(pieCanvas, {
    type: "pie",
    data: {
      labels: ["Direct", "Social", "Referral", "Email"],
      datasets: [
        {
          data: [35, 20, 25, 20],
          backgroundColor: ["#4f46e5", "#06b6d4", "#10b981", "#f59e0b"],
        },
      ],
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          position: "bottom",
          labels: { color: textColor },
        },
      },
    },
  });
}

function initAnalytics() {
  AppShell.initProtectedPage("analytics.html");
  renderAnalyticsCharts();
}

window.addEventListener("DOMContentLoaded", initAnalytics);
