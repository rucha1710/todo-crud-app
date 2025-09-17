// Add Task (Create)
function addTask() {
    let input = document.getElementById("taskInput");
    let taskText = input.value.trim();
  
    if (taskText === "") {
      alert("Please enter a task!");
      return;
    }
  
    let li = document.createElement("li");
  
    // Task Text
    let span = document.createElement("span");
    span.textContent = taskText;
  
    // Mark as completed on click
    span.addEventListener("click", function () {
      li.classList.toggle("completed");
    });
  
    // Action buttons
    let actions = document.createElement("div");
    actions.className = "action-buttons";
  
    // Edit button (Update)
    let editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.className = "edit";
    editBtn.onclick = function () {
      let newTask = prompt("Edit task:", span.textContent);
      if (newTask !== null && newTask.trim() !== "") {
        span.textContent = newTask.trim();
      }
    };
  
    // Delete button (Delete)
    let delBtn = document.createElement("button");
    delBtn.textContent = "X";
    delBtn.className = "delete";
    delBtn.onclick = function () {
      li.remove();
    };
  
    actions.appendChild(editBtn);
    actions.appendChild(delBtn);
  
    li.appendChild(span);
    li.appendChild(actions);
  
    document.getElementById("taskList").appendChild(li);
  
    input.value = ""; // Clear input
  }

