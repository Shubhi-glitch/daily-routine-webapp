const KEY = "daily-routine-tasks";
const form = document.getElementById("taskForm");
const taskList = document.getElementById("taskList");
let tasks = loadTasks();

function loadTasks() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || [];
  } catch {
    return [];
  }
}

function saveTasks() {
  try {
    localStorage.setItem(KEY, JSON.stringify(tasks));
  } catch {
    // Storage can be blocked. The planner still works until the page is closed.
  }
}

function showTasks() {
  tasks.sort((a, b) => a.time.localeCompare(b.time));
  taskList.replaceChildren(
    ...tasks.map((task) => {
      const li = document.createElement("li");
      li.textContent = `${task.time}  ${task.text} `;
      const done = document.createElement("button");
      done.type = "button";
      done.textContent = "Done";
      done.addEventListener("click", () => {
        tasks = tasks.filter((t) => t !== task);
        saveTasks();
        showTasks();
      });
      li.append(done);
      return li;
    }),
  );
}

// Runs every second, so the clock and the reminders share one timer.
function tick() {
  const now = new Date();
  document.getElementById("time").textContent = now.toLocaleTimeString();
  document.getElementById("date").textContent = now.toDateString();

  const today = now.toDateString();
  const time = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
  const due = tasks.filter((t) => t.time === time && t.reminded !== today);
  if (!due.length) return;
  due.forEach((t) => (t.reminded = today));
  saveTasks();
  alert(`Reminder: ${due.map((t) => t.text).join(", ")}`);
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  tasks.push({
    text: document.getElementById("taskInput").value.trim(),
    time: document.getElementById("reminderTime").value,
  });
  saveTasks();
  showTasks();
  form.reset();
});

showTasks();
tick();
setInterval(tick, 1000);
