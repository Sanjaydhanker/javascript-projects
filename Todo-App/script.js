const inputBox = document.querySelector(".input");
const tasksList = document.querySelector(".taskslist");
const addTask = document.querySelector(".addBtn");

// localStorage.setItem(task, inputBox.value);

function addTaskList() {
  const task = inputBox.value.trim();
  if (!task) {
    alert("Please enter task");
  } else {
    let li = document.createElement("li");
    li.textContent = inputBox.value;
    tasksList.appendChild(li);

    let deleteIcon = document.createElement("span");
    deleteIcon.textContent = "×";
    li.appendChild(deleteIcon);
  }
  inputBox.value = "";
  saveData();
}

addTask.addEventListener("click", addTaskList);

inputBox.addEventListener("keydown", (e) => {
  if (e.key == "Enter") addTaskList();
});

tasksList.addEventListener("click", (e) => {
  if (e.target.tagName === "LI") {
    e.target.classList.toggle("checked");
    saveData();
  } else if (e.target.tagName === "SPAN") {
    e.target.parentElement.remove();
    saveData();
  }
});
// localstorage

function saveData() {
  localStorage.setItem("data", tasksList.innerHTML);
}

function showData() {
  tasksList.innerHTML = localStorage.getItem("data");
}
showData();
