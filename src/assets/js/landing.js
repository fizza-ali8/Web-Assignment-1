window.addEventListener("DOMContentLoaded", () => {
  StorageUtil.seedData();
  const settings = StorageUtil.read(StorageUtil.KEYS.settings, { darkMode: false });
  document.body.classList.toggle("dark", !!settings.darkMode);
});
