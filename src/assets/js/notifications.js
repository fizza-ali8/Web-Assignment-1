function getNotifications() {
  return StorageUtil.read(StorageUtil.KEYS.notifications, []);
}

function saveNotifications(notifications) {
  StorageUtil.write(StorageUtil.KEYS.notifications, notifications);
}

function renderNotifications() {
  const list = document.getElementById("notificationList");
  const notifications = getNotifications();
  list.innerHTML = notifications
    .map(
      (item) => `
      <li class="notification-item ${item.read ? "read" : ""}">
        <div>
          <p>${item.message}</p>
          <small>${item.time}</small>
        </div>
        <div class="actions">
          <button class="btn-small" onclick="markRead(${item.id})">Mark read</button>
          <button class="btn-small btn-danger" onclick="deleteNotification(${item.id})">Delete</button>
        </div>
      </li>`
    )
    .join("");
}

function markRead(id) {
  const updated = getNotifications().map((notification) =>
    notification.id === id ? { ...notification, read: true } : notification
  );
  saveNotifications(updated);
  renderNotifications();
}

function deleteNotification(id) {
  saveNotifications(getNotifications().filter((item) => item.id !== id));
  renderNotifications();
}

function initNotifications() {
  AppShell.initProtectedPage("notifications.html");
  renderNotifications();
}

window.markRead = markRead;
window.deleteNotification = deleteNotification;
window.addEventListener("DOMContentLoaded", initNotifications);
