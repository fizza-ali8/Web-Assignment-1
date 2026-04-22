const KEYS = {
  users: "admin_users",
  products: "admin_products",
  notifications: "admin_notifications",
  settings: "admin_settings",
  account: "admin_account",
  loggedIn: "admin_logged_in",
};

function read(key, fallback) {
  const raw = localStorage.getItem(key);
  if (!raw) return fallback;
  try {
    return JSON.parse(raw);
  } catch (error) {
    return fallback;
  }
}

function write(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function seedData() {
  if (!read(KEYS.users, null)) {
    write(KEYS.users, [
      { id: 1, name: "Ayesha Khan", email: "ayesha@demo.com", role: "Admin", status: "Active" },
      { id: 2, name: "Ali Raza", email: "ali@demo.com", role: "Editor", status: "Inactive" },
      { id: 3, name: "Sara Ahmed", email: "sara@demo.com", role: "Manager", status: "Active" },
    ]);
  }

  if (!read(KEYS.products, null)) {
    write(KEYS.products, [
      { id: 1, name: "Wireless Mouse", price: 1200, status: "In Stock", quantity: 25, picture: "https://picsum.photos/60?1" },
      { id: 2, name: "Mechanical Keyboard", price: 7500, status: "Low Stock", quantity: 7, picture: "https://picsum.photos/60?2" },
      { id: 3, name: "Monitor 24 inch", price: 32000, status: "In Stock", quantity: 14, picture: "https://picsum.photos/60?3" },
    ]);
  }

  if (!read(KEYS.notifications, null)) {
    write(KEYS.notifications, [
      { id: 1, message: "New user registered", read: false, time: "2 min ago" },
      { id: 2, message: "Order placed successfully", read: false, time: "10 min ago" },
      { id: 3, message: "Settings updated", read: true, time: "1 hour ago" },
    ]);
  }

  if (!read(KEYS.settings, null)) {
    write(KEYS.settings, { name: "Admin User", email: "admin@demo.com", darkMode: false });
  }
}

window.StorageUtil = { KEYS, read, write, seedData };
