let editingUserId = null;

function getUsers() {
  return StorageUtil.read(StorageUtil.KEYS.users, []);
}

function saveUsers(users) {
  StorageUtil.write(StorageUtil.KEYS.users, users);
}

function renderUsersTable(filter = "") {
  const tbody = document.getElementById("usersTableBody");
  const users = getUsers().filter((user) =>
    `${user.name} ${user.email} ${user.role}`.toLowerCase().includes(filter.toLowerCase())
  );

  tbody.innerHTML = users
    .map(
      (user) => `
      <tr>
        <td>${user.name}</td>
        <td>${user.email}</td>
        <td>${user.role}</td>
        <td><span class="status-badge ${user.status.toLowerCase()}">${user.status}</span></td>
        <td>
          <button class="btn-small" onclick="editUser(${user.id})">Edit</button>
          <button class="btn-small btn-danger" onclick="deleteUser(${user.id})">Delete</button>
        </td>
      </tr>`
    )
    .join("");
}

function resetUserForm() {
  editingUserId = null;
  document.getElementById("userForm").reset();
  document.getElementById("userSubmitBtn").textContent = "Add User";
}

function editUser(id) {
  const user = getUsers().find((item) => item.id === id);
  if (!user) return;
  editingUserId = id;
  document.getElementById("userName").value = user.name;
  document.getElementById("userEmail").value = user.email;
  document.getElementById("userRole").value = user.role;
  document.getElementById("userStatus").value = user.status;
  document.getElementById("userSubmitBtn").textContent = "Update User";
}

function deleteUser(id) {
  const users = getUsers().filter((user) => user.id !== id);
  saveUsers(users);
  renderUsersTable(document.getElementById("userSearch").value);
}

function initUsers() {
  AppShell.initProtectedPage("users.html");
  renderUsersTable();

  document.getElementById("userForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("userName").value.trim();
    const email = document.getElementById("userEmail").value.trim();
    const role = document.getElementById("userRole").value;
    const status = document.getElementById("userStatus").value;
    if (!name || !email) return;

    const users = getUsers();
    if (editingUserId) {
      const index = users.findIndex((user) => user.id === editingUserId);
      if (index !== -1) users[index] = { ...users[index], name, email, role, status };
    } else {
      users.push({ id: Date.now(), name, email, role, status });
    }

    saveUsers(users);
    renderUsersTable(document.getElementById("userSearch").value);
    resetUserForm();
  });

  document.getElementById("userSearch").addEventListener("input", (event) => {
    renderUsersTable(event.target.value);
  });

  document.getElementById("resetUserBtn").addEventListener("click", resetUserForm);
}

window.editUser = editUser;
window.deleteUser = deleteUser;
window.addEventListener("DOMContentLoaded", initUsers);
