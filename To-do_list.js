// function saveTasks() {
//   let tasks = [];
//   document.querySelectorAll("#taskList li").forEach((li) => {
//     tasks.push(li.firstChild.textContent.trim());
//   });
//   localStorage.setItem("tasks", JSON.stringify(tasks));
// }

// window.onload = () => {
//   let saved = JSON.parse(localStorage.getItem("tasks")) || [];
//   saved.forEach((text) => addTask(text));
// };

// function addTask(text) {
//   let input = document.getElementById("taskInput");

//   let taskText = text || input.value.trim();
//   if (!taskText) {
//     return alert("Please write something");
//   }

//   let li = document.createElement("li");
//   li.innerHTML = `${taskText} <button onclick="deleteTask(this)">Delete</button>`;

//   document.getElementById("taskList").appendChild(li);
//   saveTasks();

//   input.value = "";
// }

// function deleteTask(button) {
//   button.parentElement.remove();
//   saveTasks();
// }

function saveTasks() {
  let tasks = [];
  document.querySelectorAll("#taskList li").forEach((li) => {
    tasks.push({
      text: li.querySelector("span").textContent,
      done: li.querySelector("input").checked,
    });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

window.onload = () => {
  let saved = JSON.parse(localStorage.getItem("tasks")) || [];
  saved.forEach((task) => addTask(task.text, task.done));
};

function addTask(text = "", done = false) {
  let input = document.getElementById("taskInput");
  let taskText = text || input.value.trim();

  if (!taskText) {
    return alert("Please write something");
  }

  let li = document.createElement("li");

  let checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = done;

  let span = document.createElement("span");
  span.textContent = taskText;
  if (done) span.classList.add("done");

  checkbox.onchange = function () {
    span.classList.toggle("done", checkbox.checked);
    saveTasks();
  };

  let delBtn = document.createElement("button");
  delBtn.textContent = "Delete";
  delBtn.onclick = function () {
    li.remove();
    saveTasks();
  };

  li.appendChild(checkbox);
  li.appendChild(span);
  li.appendChild(delBtn);
  document.getElementById("taskList").appendChild(li);

  saveTasks();
  input.value = "";
}
