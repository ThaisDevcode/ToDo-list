const taskInput = document.getElementById("taskInput");
const addButton = document.getElementById("addButton");
const taskList = document.getElementById("taskList");
const taskCounter = document.getElementById("taskCounter");
const clearCompleted = document.getElementById("clearCompleted");

// Carrega as tarefas salvas
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateCounter() {
    const pendingTasks = tasks.filter(function(task) {
        return !task.completed;
    }).length;

    if (pendingTasks === 1) {
        taskCounter.textContent = "1 tarefa pendente";
    } else {
        taskCounter.textContent = `${pendingTasks} tarefas pendentes`;
    }
}

function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach(function(task, index) {

        const taskElement = document.createElement("li");

        taskElement.innerHTML = `
            <span 
                class="${task.completed ? "completed" : ""}"
                onclick="completeTask(${index})"
            >
                ${task.text}
            </span>

            <button onclick="removeTask(${index})">
                Excluir
            </button>
        `;

        taskList.appendChild(taskElement);
    });

    updateCounter();
}

addButton.addEventListener("click", function() {

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Digite uma tarefa!");
        return;
    }

    const newTask = {
        text: taskText,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();
    renderTasks();

    taskInput.value = "";
});

function completeTask(index) {
    tasks[index].completed = !tasks[index].completed;

    saveTasks();
    renderTasks();
}

function removeTask(index) {
    tasks.splice(index, 1);

    saveTasks();
    renderTasks();
}

clearCompleted.addEventListener("click", function() {
    tasks = tasks.filter(function(task) {
        return !task.completed;
    });

    saveTasks();
    renderTasks();
});

// Mostra as tarefas quando a página abre
renderTasks();