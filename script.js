const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const searchInput = document.getElementById("searchInput");
const prioritySelect = document.getElementById("priority");
const modeToggle = document.getElementById("modeToggle");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

function addTask() {
  if (taskInput.value === "") return;

  tasks.push({
    text: taskInput.value,
    priority: prioritySelect.value,
    completed: false,
    time: new Date().toLocaleString()
  });

  taskInput.value = "";
  saveAndRender();
}

function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    if (
      currentFilter === "completed" && !task.completed ||
      currentFilter === "pending" && task.completed
    ) return;

    if (!task.text.toLowerCase().includes(searchInput.value.toLowerCase())) return;

    const li = document.createElement("li");
    li.className = task.priority.toLowerCase();
    if (task.completed) li.classList.add("completed");

    li.innerHTML = `
      <strong>${task.text}</strong>
      <small>${task.priority} • ${task.time}</small>
      <div>
        <button onclick="toggleTask(${index})">✔</button>
        <button onclick="deleteTask(${index})">🗑</button>
      </div>
    `;

    taskList.appendChild(li);
  });
}

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  saveAndRender();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveAndRender();
}

function filterTasks(type) {
  currentFilter = type;
  renderTasks();
}

function saveAndRender() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

modeToggle.onclick = () => {
  document.body.classList.toggle("dark");
};

searchInput.addEventListener("keyup", renderTasks);

saveAndRender();