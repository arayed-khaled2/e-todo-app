const API_URL = "http://localhost:3000";
let token = null;

document.getElementById("showRegisterBtn").addEventListener("click", () => {
  document.getElementById("loginSection").style.display = "none";
  document.getElementById("registerSection").style.display = "block";
});

document.getElementById("showLoginBtn").addEventListener("click", () => {
  document.getElementById("registerSection").style.display = "none";
  document.getElementById("loginSection").style.display = "block";
});

document.getElementById("forgotBtn").addEventListener("click", () => {
  document.getElementById("loginSection").style.display = "none";
  document.getElementById("forgotSection").style.display = "block";
});

document.getElementById("backToLoginBtn").addEventListener("click", () => {
  document.getElementById("forgotSection").style.display = "none";
  document.getElementById("loginSection").style.display = "block";
});

document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  try {
    const res = await fetch(`${API_URL}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();

    if (data.token) {
      token = data.token;
      localStorage.setItem("token", token);
      alert("Connexion réussie !");
    } else {
      alert(data.msg || "Erreur de connexion");
    }
  } catch (err) {
    alert("Erreur serveur");
  }
});

document.getElementById("registerForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const firstname = document.getElementById("registerFirstname").value;
  const name = document.getElementById("registerName").value;
  const email = document.getElementById("registerEmail").value;
  const password = document.getElementById("registerPassword").value;

  try {
    const res = await fetch(`${API_URL}/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ firstname, name, email, password })
    });
    const data = await res.json();

    if (data.token) {
      token = data.token;
      localStorage.setItem("token", token);
      alert("Inscription réussie !");
    } else {
      alert(data.msg || "Erreur d’inscription");
    }
  } catch (err) {
    alert("Erreur serveur");
  }
});

document.getElementById("forgotForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const email = document.getElementById("forgotEmail").value;

  try {
    const res = await fetch(`${API_URL}/forgot-password`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email })
    });
    const data = await res.json();

    alert(data.msg || "Si l’email existe, un lien de réinitialisation a été envoyé.");
    document.getElementById("forgotSection").style.display = "none";
    document.getElementById("loginSection").style.display = "block";
  } catch (err) {
    alert("Erreur serveur");
  }
});