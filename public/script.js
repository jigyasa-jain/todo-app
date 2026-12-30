let isLogin = true;
let token = localStorage.getItem("token");

if (token) openTodos();

function switchMode() {
  isLogin = !isLogin;
  document.getElementById("formTitle").innerText = isLogin ? "Login" : "Signup";
  document.getElementById("submitBtn").innerText = isLogin ? "Login" : "Signup";
  document.getElementById("switchBtn").innerText = isLogin ? "Go to Signup" : "Go to Login";
  document.getElementById("name").classList.toggle("hidden", isLogin);
}

async function submitAuth() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const url = isLogin ? "/user/login" : "/user/signup";
  const body = isLogin ? { email, password } : { name, email, password };

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });

  const data = await res.json();
  if (!res.ok) return alert(data.message || data.errors || "Error");


  if (isLogin) {
    token = data.token;
    localStorage.setItem("token", token);
    openTodos();
  } else {
    alert("Signup done! Now login.");
    switchMode();
  }
}

function openTodos() {
  document.getElementById("authBox").classList.add("hidden");
  document.getElementById("todoBox").classList.remove("hidden");
  loadTodos();
}

function logout() {
  localStorage.removeItem("token");
  location.reload();
}

async function loadTodos() {
  const res = await fetch("/todo/fetch", {
    headers: { Authorization: "Bearer " + token }
  });
  if (res.status === 401) return logout();
  const list = document.getElementById("list");
  list.innerHTML = "";
  if (!res.ok) return;

  const data = await res.json();
  data.fetched_Todo.forEach(item => {
    const logs = (item.history || [])
      .map(h => `<li>${h.action} - ${new Date(h.timestamp).toLocaleTimeString()}</li>`)
      .join("");

    list.innerHTML += `
      <div class="todo">
        <p class="${item.completed ? "done" : ""}">${item.title}</p>
        <button onclick="toggleStatus('${item._id}', ${!item.completed})">
          ${item.completed ? "Undo" : "Done"}
        </button>
        <button onclick="renameTodo('${item._id}', '${item.title}')">Edit</button>
        <button onclick="deleteTodo('${item._id}')">Delete</button>
        <ul>${logs}</ul>
      </div>
    `;
  });
}

async function addTodo() {
  const input = document.getElementById("titleInput");
  if (!input.value.trim()) return;

  await fetch("/todo/create", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + token
    },
    body: JSON.stringify({ title: input.value })
  });

  input.value = "";
  loadTodos();
}

async function toggleStatus(id, completed) {
  await fetch("/todo/update/" + id, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + token
    },
    body: JSON.stringify({ completed })
  });
  loadTodos();
}

async function renameTodo(id, oldTitle) {
  const title = prompt("New title:", oldTitle);
  if (!title || title === oldTitle) return;

  await fetch("/todo/update/" + id, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + token
    },
    body: JSON.stringify({ title })
  });
  loadTodos();
}

async function deleteTodo(id) {
  await fetch("/todo/delete/" + id, {
    method: "DELETE",
    headers: { Authorization: "Bearer " + token }
  });
  loadTodos();
}
