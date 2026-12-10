function addTask() {
  const taskInput = document.getElementById("todo-input");
  const taskText = taskInput.value.trim();
  const errorMessage = document.getElementById("error-message");

  if (taskText === "") {
    errorMessage.textContent = "Please enter a task.";
    return;
  }

  errorMessage.textContent = "";

  const li = document.createElement("li");
  li.className = "list-group-item d-flex justify-content-between align-items-center";

  const span = document.createElement("span");
  span.textContent = taskText;

  const deleteButton = document.createElement("button");
  deleteButton.textContent = "Delete";
  deleteButton.className = "btn btn-danger btn-sm";

  deleteButton.addEventListener("click", function () {
    li.remove();
  });

  li.appendChild(span);
  li.appendChild(deleteButton);

  document.getElementById("todo-list").appendChild(li);

  const input = document.getElementById("todo-input");
  input.value = "";
  input.focus();
}

document.getElementById("todo-input").addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    addTask();
  }
});