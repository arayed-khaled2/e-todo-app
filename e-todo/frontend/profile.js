const API_URL = "http://localhost:3000/api";

function getToken() {
  return localStorage.getItem("token");
}
function authHeaders() {
  const token = getToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function requireAuth() {
  if (!getToken()) {
    window.location.href = "index.html";
    return false;
  }
  return true;
}

async function loadProfile() {
  const res = await fetch(`${API_URL}/user`, { headers: authHeaders() });
  const user = await res.json();
  const el = document.getElementById("profile");
  el.innerHTML = `
    <p>Email: ${user.email}</p>
    <p>Prénom: ${user.firstname}</p>
    <p>Nom: ${user.name}</p>
    <p>Créé le: ${user.created_at}</p>
  `;
}

document.getElementById("logout").addEventListener("click", () => {
  localStorage.removeItem("token");
  window.location.href = "index.html";
});

document.getElementById("goTodos").addEventListener("click", () => {
  window.location.href = "todos.html";
});

window.addEventListener("DOMContentLoaded", async () => {
  if (await requireAuth()) loadProfile();
});