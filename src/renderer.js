import "./index.css";

const taskInput = document.getElementById("task-input");
const addTaskBtn = document.getElementById("add-task-btn");
const taskList = document.getElementById("task-list");

const createTaskElement = (task) => {
  const li = document.createElement("li");
  if (task.completed) li.classList.add("completed");

  // Checkbox
  const checkbox = document.createElement("div");
  checkbox.className = `task-checkbox${task.completed ? " checked" : ""}`;
  checkbox.addEventListener("click", async () => {
    await window.api.markComplete({ id: task.id, completed: task.completed ? 0 : 1 });
    await renderTasks();
  });

  // Title
  const title = document.createElement("span");
  title.className = "task-title";
  title.textContent = task.title;

  // Delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.className = "delete-btn";
  deleteBtn.textContent = "×";
  deleteBtn.addEventListener("click", async () => {
    await window.api.deleteTask(task.id);
    await renderTasks();
  });

  li.appendChild(checkbox);
  li.appendChild(title);
  li.appendChild(deleteBtn);
  return li;
};

const handleAddTask = async () => {
  const title = taskInput.value.trim();
  if (!title) return;
  await window.api.addTask(title);
  taskInput.value = "";
  await renderTasks();
};

addTaskBtn.addEventListener("click", handleAddTask);
taskInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") handleAddTask();
});

const renderTasks = async () => {
  taskList.innerHTML = "";
  const tasks = await window.api.getAllTasks();

  if (tasks.length === 0) {
    const emptyState = document.createElement("div");
    emptyState.className = "empty-state";
    emptyState.textContent = "No tasks yet. Add one above!";
    taskList.appendChild(emptyState);
    return;
  }

  tasks.forEach((task) => {
    taskList.appendChild(createTaskElement(task));
  });
};

renderTasks();