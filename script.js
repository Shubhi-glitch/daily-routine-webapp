function updateClock() {
  const now = new Date();
  document.getElementById("time").textContent = now.toLocaleTimeString();
  document.getElementById("date").textContent = now.toDateString();
}
setInterval(updateClock, 1000);
updateClock();

const form = document.getElementById("taskForm");
const taskList = document.getElementById("taskList");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const taskText = document.getElementById("taskInput").value;
  const reminderTime = document.getElementById("reminderTime").value;

  const li = document.createElement("li");
  li.textContent = `${taskText} ⏰ at ${reminderTime}`;
  taskList.appendChild(li);

  const now = new Date();
  const [h, m] = reminderTime.split(":");
  const reminderDate = new Date();
  reminderDate.setHours(h, m, 0, 0);

  const timeDiff = reminderDate - now;
  if (timeDiff > 0) {
    setTimeout(() => {
      alert(`🔔 Reminder: ${taskText}`);
    }, timeDiff);
  }

  form.reset();
});