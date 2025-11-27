const API_URL =
  window.location.hostname === "localhost"
    ? "http://localhost:3000/api"
    : "http://backend:3000/api";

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
  const res = await fetch(`${API_URL}/todos`, { headers: authHeaders() });
  const data = await res.json();

  const todos = Array.isArray(data) ? data : [data];

  const list = document.getElementById("todoList");
  list.innerHTML = "";
  if (todos.length === 0) {
    const emptyMessage = document.createElement('li');
    emptyMessage.textContent = "Aucune tâche pour le moment. Créez-en une!";
    emptyMessage.style.textAlign = 'center';
    emptyMessage.style.fontStyle = 'italic';
    emptyMessage.style.color = '#7f8c8d';
    list.appendChild(emptyMessage);
    return;
  }

  todos.forEach((t) => {
    const li = document.createElement("li");
    li.dataset.id = t.id;

    if (t.status === 'done') {
      li.classList.add('completed');
    }

    li.innerHTML = `
      <input type="checkbox" class="todo-checkbox" ${t.status === 'done' ? 'checked' : ''} aria-label="Marquer la tâche '${t.title}' comme terminée">
      <div class="todo-content">
          <h3>${t.title}</h3>
          <p>${t.description}</p>
          <div class="todo-meta">
              Échéance: ${new Date(t.due_time).toLocaleString()} | Statut: ${t.status}
          </div>
      </div>
      <div class="todo-actions">
          <button data-id="${t.id}" class="deleteBtn" aria-label="Supprimer la tâche '${t.title}'">Supprimer</button>
      </div>
    `;
    list.appendChild(li);
  });

  document.querySelectorAll(".todo-checkbox").forEach((checkbox) => {
    checkbox.addEventListener("change", async (event) => {
      const li = event.target.closest('li');
      const id = event.target.closest('li').dataset.id;
      const newStatus = event.target.checked ? "done" : "todo";
      if (newStatus === "done") {
        li.classList.add('done');
      } else {
        li.classList.remove('done');
      }

      const res = await fetch(`${API_URL}/todos/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", ...authHeaders() },
        body: JSON.stringify({ status: newStatus })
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

  const res = await fetch(`${API_URL}/todos`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...authHeaders() },
    body: JSON.stringify({ title, description, due_time, status })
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