const API_URL = "http://localhost:3000/api";

for (let i = 0; i < 60; i++) {
  const p = document.createElement('div');
  p.classList.add('particle');
  const s = Math.random() * 3 + 1;
  p.style.width = s + 'px';
  p.style.height = s + 'px';
  p.style.left = Math.random() * 100 + '%';
  p.style.top = Math.random() * 100 + '%';
  p.style.animationDelay = Math.random() * 10 + 's';
  document.body.appendChild(p);
}

window.addEventListener("DOMContentLoaded", () => {
  let token = localStorage.getItem("token") || null;

  function setToken(t) {
    token = t;
    localStorage.setItem("token", t);
  }
  function clearToken() {
    token = null;
    localStorage.removeItem("token");
  }
  function authHeaders() {
    return token ? { Authorization: `Bearer ${token}` } : {};
  }
  function show(sectionId) {
    ["loginSection", "registerSection", "forgotSection"].forEach((id) => {
      document.getElementById(id).style.display = id === sectionId ? "block" : "none";
    });
  }
  function toTodos() {
    window.location.href = "todos.html";
  }

  document.getElementById("showRegisterBtn").addEventListener("click", () => show("registerSection"));
  document.getElementById("showLoginBtn").addEventListener("click", () => show("loginSection"));
  document.getElementById("forgotBtn").addEventListener("click", () => show("forgotSection"));
  document.getElementById("backToLoginBtn").addEventListener("click", () => show("loginSection"));

  document.getElementById("loginForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value.trim();

    try {
      const res = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();

      if (!res.ok) {
        alert(data.msg || "Erreur de connexion");
        return;
      }

      if (data.token) {
        setToken(data.token);
        alert("Connexion réussie !");
        toTodos();
      } else {
        alert("Réponse inattendue: token manquant");
      }
    } catch {
      alert("Erreur serveur");
    }
  });

  document.getElementById("registerForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const firstname = document.getElementById("registerFirstname").value.trim();
    const name = document.getElementById("registerName").value.trim(); // 🔑 backend attend "name"
    const email = document.getElementById("registerEmail").value.trim();
    const password = document.getElementById("registerPassword").value.trim();

    try {
      const res = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ firstname, name, email, password }) // 🔑 cohérent avec backend
      });
      const data = await res.json();

      if (!res.ok) {
        alert(data.msg || "Erreur d'inscription");
        return;
      }

      alert("Inscription réussie ! Connecte-toi.");
      show("loginSection");
    } catch {
      alert("Erreur serveur");
    }
  });

  document.getElementById("forgotForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.getElementById("forgotEmail").value.trim();

    try {
      const res = await fetch(`${API_URL}/auth/forgot-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email })
      });
      const data = await res.json();

      alert(data.msg || "Si l'email existe, un lien de réinitialisation a été envoyé.");
      show("loginSection");
    } catch {
      alert("Erreur serveur");
      show("loginSection");
    }
  });

  if (token) {
    toTodos();
  } else {
    show("loginSection");
  }
});