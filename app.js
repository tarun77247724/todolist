// Simple Todo app (vanilla JS)
(function () {
  const form = document.getElementById("task-form");
  const input = document.getElementById("task-input");
  const list = document.getElementById("task-list");
  const countEl = document.getElementById("count");
  const clearCompletedBtn = document.getElementById("clear-completed");

  let tasks = loadTasks();

  function saveTasks() {
    localStorage.setItem("tasks_v1", JSON.stringify(tasks));
  }

  function loadTasks() {
    try {
      return JSON.parse(localStorage.getItem("tasks_v1") || "[]");
    } catch (e) {
      return [];
    }
  }

  function render() {
    list.innerHTML = "";
    tasks.forEach((task) => {
      const li = document.createElement("li");
      li.className = "task" + (task.completed ? " completed" : "");
      li.dataset.id = task.id;

      const check = document.createElement("button");
      check.className = "checkbox" + (task.completed ? " checked" : "");
      check.title = task.completed ? "Mark as active" : "Mark as completed";
      check.setAttribute("aria-pressed", String(task.completed));

      check.addEventListener("click", () => {
        toggleComplete(task.id);
      });

      const label = document.createElement("div");
      label.className = "label";
      label.textContent = task.text;

      const del = document.createElement("button");
      del.className = "delete";
      del.innerHTML = "Delete";
      del.addEventListener("click", () => {
        deleteTask(task.id);
      });

      li.appendChild(check);
      li.appendChild(label);
      li.appendChild(del);
      list.appendChild(li);
    });

    updateCount();
  }

  function updateCount() {
    const total = tasks.length;
    const remaining = tasks.filter((t) => !t.completed).length;
    countEl.textContent =
      remaining +
      (remaining === 1 ? " task" : " tasks") +
      " left — " +
      total +
      " total";
  }

  function addTask(text) {
    const t = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      text: text.trim(),
      completed: false,
    };
    tasks.unshift(t);
    saveTasks();
    render();
  }

  function toggleComplete(id) {
    tasks = tasks.map((t) =>
      t.id === id ? { ...t, completed: !t.completed } : t
    );
    saveTasks();
    render();
  }

  function deleteTask(id) {
    tasks = tasks.filter((t) => t.id !== id);
    saveTasks();
    render();
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = input.value;
    if (!val.trim()) return;
    addTask(val);
    input.value = "";
    input.focus();
  });

  clearCompletedBtn.addEventListener("click", () => {
    tasks = tasks.filter((t) => !t.completed);
    saveTasks();
    render();
  });

  // initial render
  render();
})();
