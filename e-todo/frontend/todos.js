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

async function loadTodos() {
  const res = await fetch(`${API_URL}/user/todos`, { headers: authHeaders() });
  const todos = await res.json();
  const list = document.getElementById("todoList");
  list.innerHTML = "";

  todos.forEach((t) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <strong>${t.title}</strong> — ${t.status}<br/>
      ${t.description}<br/>
      Échéance: ${t.due_time}<br/>
      <button data-id="${t.id}" class="doneBtn">Marquer terminée</button>
      <button data-id="${t.id}" class="deleteBtn">Supprimer</button>
    `;
    list.appendChild(li);
  });

  document.querySelectorAll(".doneBtn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const id = btn.getAttribute("data-id");
      const res = await fetch(`${API_URL}/todos/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", ...authHeaders() },
        body: JSON.stringify({ status: "done" })
      });
      if (res.ok) loadTodos();
    });
  });

  document.querySelectorAll(".deleteBtn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const id = btn.getAttribute("data-id");
      const res = await fetch(`${API_URL}/todos/${id}`, {
        method: "DELETE",
        headers: authHeaders()
      });
      if (res.ok) loadTodos();
    });
  });
}

document.getElementById("createTodoForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const title = document.getElementById("todoTitle").value.trim();
  const description = document.getElementById("todoDescription").value.trim();
  const due_time = document.getElementById("todoDueTime").value;
  const status = document.getElementById("todoStatus").value;

  const resUser = await fetch(`${API_URL}/user`, { headers: authHeaders() });
  const user = await resUser.json();

  const res = await fetch(`${API_URL}/todos`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...authHeaders() },
    body: JSON.stringify({ title, description, due_time, status, user_id: user.id })
  });

  if (res.ok) {
    e.target.reset();
    loadTodos();
  } else {
    const data = await res.json();
    alert(data.msg || "Erreur création");
  }
});

document.getElementById("logout").addEventListener("click", () => {
  localStorage.removeItem("token");
  window.location.href = "index.html";
});

document.getElementById("goProfile").addEventListener("click", () => {
  window.location.href = "profile.html";
});

window.addEventListener("DOMContentLoaded", async () => {
  if (await requireAuth()) loadTodos();
});