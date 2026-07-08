// ===============================
// Get Elements
// ===============================

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const clearBtn = document.getElementById("clearBtn");
const taskList = document.getElementById("taskList");

const searchInput = document.getElementById("searchInput");

const priority = document.getElementById("priority");
const dueDate = document.getElementById("dueDate");

const taskCount = document.getElementById("taskCount");
const completedCount = document.getElementById("completedCount");
const pendingCount = document.getElementById("pendingCount");

const allBtn = document.getElementById("allBtn");
const completedBtn = document.getElementById("completedBtn");
const pendingBtn = document.getElementById("pendingBtn");


// ===============================
// Global Array
// ===============================

let tasks = [];


// ===============================
// Save Tasks
// ===============================

function saveTasks(){

    localStorage.setItem("todoList", JSON.stringify(tasks));

}


// ===============================
// Load Tasks
// ===============================

function loadTasks(){

    const data = localStorage.getItem("todoList");

    if(data){

        tasks = JSON.parse(data);

    }

}


// ===============================
// Counter
// ===============================

function updateCounter(){

    const total = tasks.length;

    const completed = tasks.filter(task => task.completed).length;

    const pending = total - completed;

    taskCount.textContent = "Total Tasks : " + total;

    completedCount.textContent = "Completed : " + completed;

    pendingCount.textContent = "Pending : " + pending;

}

// ===============================
// Render Tasks
// ===============================

function renderTasks() {

    taskList.innerHTML = "";

    tasks.forEach((task, index) => {

        const li = document.createElement("li");

        if (task.completed) {
            li.classList.add("completed");
        }

        const taskInfo = document.createElement("div");

        taskInfo.innerHTML = `
            <strong>${task.text}</strong><br>
            Priority : ${task.priority}<br>
            Due Date : ${task.dueDate}
        `;

        // Complete Button
        const completeBtn = document.createElement("button");
        completeBtn.textContent = task.completed ? "Undo" : "Complete";
        completeBtn.style.background = "green";

        completeBtn.addEventListener("click", () => {

            tasks[index].completed = !tasks[index].completed;

            saveTasks();

            renderTasks();

        });

        // Edit Button
        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.style.background = "blue";

        editBtn.addEventListener("click", () => {

            const newTask = prompt("Edit Task", task.text);

            if (newTask && newTask.trim() !== "") {

                tasks[index].text = newTask;

                saveTasks();

                renderTasks();

            }

        });

        // Delete Button
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.style.background = "red";

        deleteBtn.addEventListener("click", () => {

            tasks.splice(index, 1);

            saveTasks();

            renderTasks();

        });

        // Button Group
        const btnGroup = document.createElement("div");
        btnGroup.className = "btn-group";

        btnGroup.appendChild(completeBtn);
        btnGroup.appendChild(editBtn);
        btnGroup.appendChild(deleteBtn);

        li.appendChild(taskInfo);
        li.appendChild(btnGroup);

        taskList.appendChild(li);

    });

    updateCounter();

}

// ===============================
// Add Task
// ===============================

addBtn.addEventListener("click", () => {

    if (taskInput.value.trim() === "") {

        alert("Please enter a task!");

        return;

    }

    tasks.push({

        text: taskInput.value,

        priority: priority.value,

        dueDate: dueDate.value,

        completed: false

    });

    saveTasks();

    renderTasks();

    taskInput.value = "";

    dueDate.value = "";

});

// ===============================
// Search Task
// ===============================

searchInput.addEventListener("keyup", () => {

    const value = searchInput.value.toLowerCase();

    const items = document.querySelectorAll("#taskList li");

    items.forEach((item) => {

        if (item.innerText.toLowerCase().includes(value)) {

            item.style.display = "";

        } else {

            item.style.display = "none";

        }

    });

});


// ===============================
// Filter - All
// ===============================

allBtn.addEventListener("click", () => {

    renderTasks();

});


// ===============================
// Filter - Completed
// ===============================

completedBtn.addEventListener("click", () => {

    taskList.innerHTML = "";

    tasks.forEach((task, index) => {

        if (task.completed) {

            createTask(task, index);

        }

    });

});


// ===============================
// Filter - Pending
// ===============================

pendingBtn.addEventListener("click", () => {

    taskList.innerHTML = "";

    tasks.forEach((task, index) => {

        if (!task.completed) {

            createTask(task, index);

        }

    });

});


// ===============================
// Clear All
// ===============================

clearBtn.addEventListener("click", () => {

    if (confirm("Delete all tasks?")) {

        tasks = [];

        saveTasks();

        renderTasks();

    }

});


// ===============================
// Enter Key
// ===============================

taskInput.addEventListener("keypress", (event) => {

    if (event.key === "Enter") {

        addBtn.click();

    }

});


// ===============================
// Initialize
// ===============================

loadTasks();

renderTasks();