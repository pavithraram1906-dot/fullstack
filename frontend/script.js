const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

async function fetchTasks() {
  const res = await fetch("http://localhost:3000/tasks");
  const tasks = await res.json();
  taskList.innerHTML = "";
  tasks.forEach(task => {
    const li = document.createElement("li");
    li.textContent = task.title;
    const delBtn = document.createElement("button");
    delBtn.textContent = "delete";
    delBtn.onclick = () => deleteTask(task.id);
    li.appendChild(delBtn);
    taskList.appendChild(li);
  });
}

async function addTask() {
  const title = taskInput.value.trim();
  if (!title) return;
  await fetch("http://localhost:3000/tasks", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title })
  });
  taskInput.value = "";
  fetchTasks();
}

async function deleteTask(id) {
  await fetch(`http://localhost:3000/tasks/${id}`, { method: "DELETE" });
  fetchTasks();
}

addBtn.addEventListener("click", addTask);

fetchTasks();
