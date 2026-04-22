function isAuthenticated() {
  return localStorage.getItem(StorageUtil.KEYS.loggedIn) === "true";
}

function requireAuth() {
  if (!isAuthenticated()) {
    window.location.href = "login.html";
  }
}

function logout() {
  localStorage.removeItem(StorageUtil.KEYS.loggedIn);
  window.location.href = "login.html";
}

function initAuthPages() {
  const loginForm = document.getElementById("loginForm");
  const signupForm = document.getElementById("signupForm");

  if (loginForm) {
    loginForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const email = document.getElementById("loginEmail").value.trim();
      const password = document.getElementById("loginPassword").value.trim();
      const errorBox = document.getElementById("loginError");

      if (!email || !password) {
        errorBox.textContent = "All fields are required.";
        return;
      }

      const account = StorageUtil.read(StorageUtil.KEYS.account, null);
      if (account && account.email === email && account.password === password) {
        localStorage.setItem(StorageUtil.KEYS.loggedIn, "true");
        window.location.href = "dashboard.html";
      } else {
        errorBox.textContent = "Invalid email or password";
      }
    });
  }

  if (signupForm) {
    signupForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const email = document.getElementById("signupEmail").value.trim();
      const password = document.getElementById("signupPassword").value.trim();
      const confirmPassword = document.getElementById("signupConfirmPassword").value.trim();
      const errorBox = document.getElementById("signupError");
      const successBox = document.getElementById("signupSuccess");

      errorBox.textContent = "";
      successBox.textContent = "";

      if (!email || !password || !confirmPassword) {
        errorBox.textContent = "All fields are required.";
        return;
      }

      if (password !== confirmPassword) {
        errorBox.textContent = "Passwords do not match.";
        return;
      }

      StorageUtil.write(StorageUtil.KEYS.account, { email, password });
      successBox.textContent = "Account created successfully. You can now log in.";
      signupForm.reset();
    });
  }
}

window.AuthUtil = { isAuthenticated, requireAuth, logout, initAuthPages };
