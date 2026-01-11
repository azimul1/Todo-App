

document.getElementById("addBtn").addEventListener("click", addTodo);

function addTodo() {
  const text = document.getElementById("todoText").value;
  const date = document.getElementById("todoDate").value;

  if (text === "" || date === "") {
    alert("Please enter todo and date");
    return;
  }

  const todoList = document.getElementById("todoList");

  const todoItem = document.createElement("div");
  todoItem.className = "todo-item";

  todoItem.innerHTML = `
    <div>
      <span class="todo-text">${text}</span>
      <span class="todo-date">${formatDate(date)}</span>
    </div>
    <button class="delete-btn">Delete</button>
  `;

  todoItem.querySelector(".delete-btn").addEventListener("click", () => {
    todoItem.remove();
  });

  todoList.appendChild(todoItem);

  document.getElementById("todoText").value = "";
  document.getElementById("todoDate").value = "";
}

function formatDate(date) {
  const d = new Date(date);
  return d.getDate() + "-" + (d.getMonth() + 1) + "-" + d.getFullYear();
}
