const API_URL = "http://localhost:3000/api";

function getToken() {
  return localStorage.getItem("token");
}

function authHeaders() {
  const token = getToken();
  return token
    ? { "Content-Type": "application/json", Authorization: `Bearer ${token}` }
    : { "Content-Type": "application/json" };
}

async function requireAuth() {
  if (!getToken()) {
    window.location.href = "index.html";
    return false;
  }
  return true;
}

async function loadProfile() {
  try {
    const res = await fetch(`${API_URL}/user/user`, { headers: authHeaders() });
    if (!res.ok) throw new Error("Erreur API");

    const user = await res.json();
    console.log("Réponse API /user/user:", user);

    document.getElementById("email").textContent = user.email ?? "Non défini";
    document.getElementById("firstname").textContent = user.firstname ?? "Non défini";
    document.getElementById("name").textContent = user.name ?? "Non défini";

    const createdDate = user.created_at
      ? new Date(user.created_at).toLocaleDateString("fr-FR")
      : "Non disponible";
    document.getElementById("createdAt").textContent = createdDate;
  } catch (err) {
    console.error(err);
    alert("Impossible de charger le profil");
    window.location.href = "index.html";
  }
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

// khaled