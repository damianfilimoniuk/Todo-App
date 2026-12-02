const taskContainer = document.getElementById("screen-container");
const form = document.getElementById("form");

form.addEventListener("submit", addTask);

function addTask(e) {
    e.preventDefault();

    let taskName = document.getElementById("task-name");
    let taskNameValue = taskName.value.trim();

    if (taskNameValue !== "") {
        let newTask = document.createElement("li");
        newTask.classList.add("task");

        let newTaskDescription = document.createElement("p");
        newTaskDescription.classList.add("task__text");
        newTaskDescription.textContent = taskNameValue;

        /* BUTTONS */
        let buttonContainer = document.createElement("div");
        buttonContainer.classList.add("task__buttons")

        let finishButton = document.createElement("button");
        finishButton.innerHTML = `<i class="fa-solid fa-check"></i>`;
        finishButton.classList.add("button");
        finishButton.classList.add("button-finish");
        finishButton.setAttribute("aria-label", "Mark task as done");
        finishButton.onclick = () => {
            doneTask(newTask);
            finishButton.disabled = true;
        };

        let deleteButton = document.createElement("button");
        deleteButton.innerHTML = `<i class="fa-solid fa-trash"></i>`;
        deleteButton.classList.add("button");
        deleteButton.classList.add("button-delete");
        deleteButton.setAttribute("aria-label", "Delete task");
        deleteButton.onclick = () => deleteTask(newTask);

        buttonContainer.appendChild(finishButton);
        buttonContainer.appendChild(deleteButton);

        newTask.appendChild(newTaskDescription);
        newTask.appendChild(buttonContainer);

        taskContainer.appendChild(newTask);

        taskName.value = "";
    } else {
        alert("Please enter task name!");
        taskName.focus();
    }
}

function deleteTask(task) {
    taskContainer.removeChild(task);
}

function doneTask(task) {
    let finishButton = task.querySelector(".button-finish");
    finishButton.classList.toggle("button-finish");
    finishButton.classList.toggle("button-done");

    let text = task.querySelector(".task__text");
    text.classList.toggle("lined-through");
}