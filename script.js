const taskInput = document.getElementById("taskInput");
const timeInput = document.getElementById("timeInput");
const addButton = document.getElementById("addButton");
const taskList = document.getElementById("taskList");
const progressBar = document.getElementById("progressBar");
const counter = document.getElementById("counter");
const greeting = document.getElementById("greeting");
const themeButton = document.getElementById("themeButton");
const searchInput = document.getElementById("searchInput");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function updateGreeting() {
    const hour = new Date().getHours();

    if (hour < 12)
        greeting.textContent = "☀️ Доброе утро!";
    else if (hour < 18)
        greeting.textContent = "🌤 Добрый день!";
    else
        greeting.textContent = "🌙 Добрый вечер!";
}
if(localStorage.getItem("theme")=="dark"){

document.body.classList.add("dark");

themeButton.textContent="☀️";

}
updateGreeting();

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateProgress() {

    const done = tasks.filter(task => task.done).length;

    counter.textContent = `${done}/${tasks.length}`;

    let percent = 0;

    if (tasks.length > 0)
        percent = done / tasks.length * 100;

    progressBar.style.width = percent + "%";
}

function renderTasks() {

    taskList.innerHTML = "";

    tasks.sort((a, b) => a.time.localeCompare(b.time));

    tasks.forEach((task, index) => {
        if(
task.text
.toLowerCase()
.includes(
searchInput.value.toLowerCase()
)==false
)
return;

        const div = document.createElement("div");

        div.className = "task";

        if (task.done)
            div.classList.add("done");

        div.innerHTML = `
        <input type="checkbox" ${task.done ? "checked" : ""}>

        <div class="taskText">${task.text}</div>

        <div class="time">${task.time}</div>

        <button class="delete">×</button>
        `;

        const checkbox = div.querySelector("input");

        checkbox.addEventListener("change", () => {

            task.done = checkbox.checked;

            saveTasks();

            renderTasks();

        });

        div.querySelector(".delete").addEventListener("click", () => {

            tasks.splice(index, 1);

            saveTasks();

            renderTasks();

            searchInput.oninput=renderTasks;

        });

        taskList.appendChild(div);

    });

    updateProgress();
}

addButton.addEventListener("click", () => {

    const text = taskInput.value.trim();

    const time = timeInput.value;

    if (!text) {

        alert("Введите задачу!");

        return;

    }

    if (tasks.length >= 30) {

        alert("Максимум 30 задач.");

        return;

    }

    tasks.push({

        text,

        time,

        done: false

    });

    saveTasks();

    renderTasks();

    taskInput.value = "";

    timeInput.value = "";

});

renderTasks();

setInterval(() => {

    const now = new Date();

    const current =
        now.getHours().toString().padStart(2, "0")
        + ":" +
        now.getMinutes().toString().padStart(2, "0");

    tasks.forEach(task => {

        if (
            task.time === current &&
            !task.done &&
            !task.notified
        ) {

            alert("⏰ Пора выполнить:\n\n" + task.text);

            task.notified = true;

            saveTasks();

        }

    });

}, 30000);
themeButton.onclick=()=>{

document.body.classList.toggle("dark");

if(document.body.classList.contains("dark")){

themeButton.textContent="☀️";

localStorage.setItem("theme","dark");

}

else{

themeButton.textContent="🌙";

localStorage.setItem("theme","light");

}

}
if ("serviceWorker" in navigator) {

    navigator.serviceWorker.register("service-worker.js");

}