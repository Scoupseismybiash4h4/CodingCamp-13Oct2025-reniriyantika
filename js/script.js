// Ambil elemen dari DOM
const inputTask = document.getElementById("todo-input");
const inputDate = document.getElementById("todo-date");
const addBtn = document.getElementById("add-btn");
const taskTable = document.getElementById("task-table");
const deleteAllBtn = document.getElementById("delete-all-btn");
const filterBtn = document.getElementById("filter-btn");

let tasks = [];

// Render task ke tabel
function renderTasks(data = tasks) {
  taskTable.innerHTML = "";

  if (data.length === 0) {
    taskTable.innerHTML = `
      <tr>
        <td colspan="4" class="text-[#9da4b1] py-4">No task found</td>
      </tr>
    `;
    return;
  }

  data.forEach((task, index) => {
    const row = document.createElement("tr");
    row.className = "border-t border-[#2a2e3e]";

    row.innerHTML = `
      <td class="py-2">${task.text}</td>
      <td class="py-2">${task.date}</td>
      <td class="py-2 font-semibold ${task.done ? 'text-green-400' : 'text-yellow-400'}">
        ${task.done ? 'Done' : 'Pending'}
      </td>
      <td class="py-2">
        <button onclick="toggleStatus(${index})" class="bg-[#6c63ff] text-white px-2 py-1 rounded text-xs mr-1">
          ${task.done ? 'Undo' : 'Done'}
        </button>
        <button onclick="deleteTask(${index})" class="bg-red-500 text-white px-2 py-1 rounded text-xs">
          Delete</button>
      </td>
    `;
    taskTable.appendChild(row);
  });
}

// Tambah task
function addTask() {
  const text = inputTask.value.trim();
  const date = inputDate.value;

  if (text === "" || date === "") {
    alert("Please fill in both task and date!");
    return;
  }

  tasks.push({
    text,
    date,
    done: false,
  });

  inputTask.value = "";
  inputDate.value = "";

  renderTasks();
}

// Toggle status
function toggleStatus(index) {
  tasks[index].done = !tasks[index].done;
  renderTasks();
}

// Hapus task
function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

// Hapus semua task
function deleteAll() {
  if (confirm("Are you sure you want to delete all tasks?")) {
    tasks = [];
    renderTasks();
  }
}

// Filter hanya task yang belum selesai
function filterPending() {
  const pendingTasks = tasks.filter(task => !task.done);
  renderTasks(pendingTasks);
}

// Event listeners
deleteAllBtn.addEventListener("click", deleteAll);
filterBtn.addEventListener("click", filterPending);
