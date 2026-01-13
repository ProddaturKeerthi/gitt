document.addEventListener("DOMContentLoaded", () => {
  const taskList = document.getElementById("task-list");
  const addTaskBtn = document.getElementById("add-task-btn");
  const newTaskInput = document.getElementById("new-task");
  const themeToggle = document.getElementById("theme-toggle");

  addTaskBtn.addEventListener("click", () => {
    const taskText = newTaskInput.value.trim();
    if (taskText === "") return;

    const li = document.createElement("li");
    li.innerHTML = `
      <input type="checkbox">
      <label>${taskText}</label>
      <button class="delete-btn">❌</button>
    `;

    li.querySelector(".delete-btn").addEventListener("click", () => {
      li.classList.add("fade-out");
      setTimeout(() => li.remove(), 300);
    });

    taskList.appendChild(li);
    newTaskInput.value = "";
  });

  // Theme toggle
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    themeToggle.textContent =
      document.body.classList.contains("dark") ? "☀️" : "🌙";
  });
});
