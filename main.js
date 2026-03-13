const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");

function addTask() {
  const task = inputBox.value.trim();
  if (!task) {
    alert("Please input your task!");
    return;
  }
    const li = document.createElement("li")
    li.innerHTML = `
      <input type="checkbox" class="checkbox">
      <span class="tasks">${task}</span>
      <span class="edit-button">Edit</span>
      <span class="delete-button">Delete</span>`;

    listContainer.appendChild(li);

    inputBox.value = "";

    const checkbox = li.querySelector(".checkbox");
    const editButton = li.querySelector(".edit-button");
    const taskSpan = li.querySelector(".tasks");
    const deleteButton = li.querySelector(".delete-button");

    checkbox.addEventListener("click", function() {
      li.classList.toggle("completed", checkbox.checked);
      updateCounters();
    })

    editButton.addEventListener("click", function() {
      const update = prompt("Edit task:", taskSpan.innerHTML);
      if (update !== null && update.trim() !== "") {
        taskSpan.innerText = update;
        li.classList.remove("completed");
        checkbox.checked = false;
        updateCounters();
      }
    })

    const completedCounter = document.getElementById("completed-counter");
    const uncompletedCounter = document.getElementById("uncompleted-counter")

    function updateCounters() {
      const completedTasks = document.querySelectorAll(".completed").length;
      const uncompletedTasks = document.querySelectorAll("li:not(.completed)").length;

      completedCounter.innerHTML = completedTasks;
      uncompletedCounter.innerHTML = uncompletedTasks;
    }
    
    deleteButton.addEventListener("click", function() {
      if (confirm("yakin mau delete?")) {
        li.remove();
        updateCounters();
      }
    })
  }

