function initSettings() {
  AppShell.initProtectedPage("settings.html");
  const settings = StorageUtil.read(StorageUtil.KEYS.settings, {
    name: "",
    email: "",
    darkMode: false,
  });

  document.getElementById("settingsName").value = settings.name;
  document.getElementById("settingsEmail").value = settings.email;
  document.getElementById("darkMode").checked = settings.darkMode;

  document.getElementById("settingsForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const newSettings = {
      name: document.getElementById("settingsName").value.trim(),
      email: document.getElementById("settingsEmail").value.trim(),
      darkMode: document.getElementById("darkMode").checked,
    };

    StorageUtil.write(StorageUtil.KEYS.settings, newSettings);
    AppShell.applyDarkMode();
    document.getElementById("settingsMsg").textContent = "Settings saved successfully.";
  });

  document.getElementById("darkMode").addEventListener("change", (event) => {
    const current = StorageUtil.read(StorageUtil.KEYS.settings, {});
    StorageUtil.write(StorageUtil.KEYS.settings, { ...current, darkMode: event.target.checked });
    AppShell.applyDarkMode();
  });
}

window.addEventListener("DOMContentLoaded", initSettings);
