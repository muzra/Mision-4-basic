const timeElem = document.getElementById("time");
const taskInput = document.getElementById("taskInput");
const priority = document.getElementById("priority");
const todoTable = document.getElementById("todoTable").querySelector("tbody");
const doneList = document.getElementById("doneList");

// tampilkan waktu
function updateTime() {
  const now = new Date();
  const days = ["Minggu","Senin","Selasa","Rabu","Kamis","Jumat","Sabtu"];
  timeElem.textContent = `${days[now.getDay()]}, ${now.toLocaleDateString("id-ID")}`;
}
updateTime();

// tambah tugas
document.getElementById("addTaskBtn").addEventListener("click", () => {
  const task = taskInput.value.trim();
  if (!task) return alert("Tuliskan tugas dulu!");
  
  const row = todoTable.insertRow();
  const cellCheck = row.insertCell(0);
  const cellTask = row.insertCell(1);
  const cellPriority = row.insertCell(2);
  const cellAction = row.insertCell(3);

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.addEventListener("change", () => {
    if (checkbox.checked) {
      const li = document.createElement("li");
      li.textContent = `${task} (${priority.value})`;
      li.classList.add("done");
      doneList.appendChild(li);
      row.remove();
    }
  });
  cellCheck.appendChild(checkbox);
  cellTask.textContent = task;
  cellPriority.textContent = priority.value;

  const delBtn = document.createElement("button");
  delBtn.textContent = "Delete";
  delBtn.addEventListener("click", () => row.remove());
  cellAction.appendChild(delBtn);

  taskInput.value = "";
});

// hapus semua tugas
document.getElementById("deleteAllBtn").addEventListener("click", () => {
  todoTable.innerHTML = "";
  doneList.innerHTML = "";
});