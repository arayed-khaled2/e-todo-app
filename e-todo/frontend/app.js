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
    ["loginSection", "registerSection", "forgotSection", "resetSection"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.style.display = id === sectionId ? "block" : "none";
    });
  }
  function toTodos() {
    window.location.href = "todos.html";
  }

  function showMessage(formId, message, type = "info") {
    let msgBox = document.querySelector(`#${formId} .msg`);
    if (!msgBox) {
      msgBox = document.createElement("p");
      msgBox.className = "msg";
      document.getElementById(formId).appendChild(msgBox);
    }
    msgBox.textContent = message;
    msgBox.style.color = type === "error" ? "red" : "green";
  }

<<<<<<< HEAD
  const showRegisterBtn = document.getElementById("showRegisterBtn");
  if (showRegisterBtn) showRegisterBtn.addEventListener("click", () => show("registerSection"));

  const showLoginBtn = document.getElementById("showLoginBtn");
  if (showLoginBtn) showLoginBtn.addEventListener("click", () => show("loginSection"));
=======
  document.getElementById("registerForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const firstname = document.getElementById("registerFirstname").value.trim();
    const name = document.getElementById("registerName").value.trim();
    const email = document.getElementById("registerEmail").value.trim();
    const password = document.getElementById("registerPassword").value.trim();

    try {
      const res = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ firstname, name, email, password })
      });
      const data = await res.json();
>>>>>>> e36840b (add dark mode)

  const forgotBtn = document.getElementById("forgotBtn");
  if (forgotBtn) forgotBtn.addEventListener("click", () => show("forgotSection"));

  const backToLoginBtn = document.getElementById("backToLoginBtn");
  if (backToLoginBtn) backToLoginBtn.addEventListener("click", () => show("loginSection"));

  const backToLoginBtn2 = document.getElementById("backToLoginBtn2");
  if (backToLoginBtn2) backToLoginBtn2.addEventListener("click", () => show("loginSection"));

  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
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
          showMessage("loginForm", data.msg || "Erreur de connexion", "error");
          return;
        }

        if (data.token) {
          setToken(data.token);
          showMessage("loginForm", "Connexion réussie !", "success");
          setTimeout(toTodos, 1000);
        } else {
          showMessage("loginForm", "Réponse inattendue: token manquant", "error");
        }
      } catch {
        showMessage("loginForm", "Erreur serveur", "error");
      }
    });
  }

  const registerForm = document.getElementById("registerForm");
  if (registerForm) {
    registerForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const firstname = document.getElementById("registerFirstname").value.trim();
      const name = document.getElementById("registerName").value.trim();
      const email = document.getElementById("registerEmail").value.trim();
      const password = document.getElementById("registerPassword").value.trim();

      try {
        const res = await fetch(`${API_URL}/auth/register`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ firstname, name, email, password })
        });
        const data = await res.json();

        if (!res.ok) {
          showMessage("registerForm", data.msg || "Erreur d'inscription", "error");
          return;
        }

        showMessage("registerForm", "Inscription réussie ! Connecte-toi.", "success");
        setTimeout(() => show("loginSection"), 1500);
      } catch {
        showMessage("registerForm", "Erreur serveur", "error");
      }
    });
  }

  const forgotForm = document.getElementById("forgotForm");
  if (forgotForm) {
    forgotForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const email = document.getElementById("forgotEmail").value.trim();

      try {
        const res = await fetch(`${API_URL}/auth/forgot-password`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email })
        });
        const data = await res.json();

        showMessage("forgotForm", data.msg || "Si l'email existe, un lien de réinitialisation a été envoyé.", "success");
        setTimeout(() => show("loginSection"), 2000);
      } catch {
        showMessage("forgotForm", "Erreur serveur", "error");
        setTimeout(() => show("loginSection"), 2000);
      }
    });
  }

  const resetForm = document.getElementById("resetForm");
  if (resetForm) {
    const urlParams = new URLSearchParams(window.location.search);
    const resetToken = urlParams.get("token");

    resetForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const newPassword = document.getElementById("newPassword").value.trim();

      try {
        const res = await fetch(`${API_URL}/auth/reset-password`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ token: resetToken, password: newPassword })
        });
        const data = await res.json();

        if (!res.ok) {
          showMessage("resetForm", data.msg || "Erreur lors de la réinitialisation", "error");
          return;
        }

        showMessage("resetForm", "Mot de passe réinitialisé avec succès !", "success");
        setTimeout(() => show("loginSection"), 2000);
      } catch {
        showMessage("resetForm", "Erreur serveur", "error");
      }
    });
  }

  if (token) {
    toTodos();
  } else {
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get("token")) {
      show("resetSection");
    } else {
      show("loginSection");
    }
  }
});