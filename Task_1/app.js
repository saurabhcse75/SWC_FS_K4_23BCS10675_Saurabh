const taskInput = document.getElementById("taskInput");
const addButton = document.getElementById("addTaskButton");
const taskList = document.getElementById("taskList");

function createTaskItem(taskText) {
    const listItem = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "task-checkbox";

    const taskLabel = document.createElement("span");
    taskLabel.className = "task-text";
    taskLabel.textContent = taskText;

    const editInput = document.createElement("input");
    editInput.type = "text";
    editInput.className = "edit-input";
    editInput.value = taskText;
    editInput.hidden = true;

    const actions = document.createElement("div");
    actions.className = "task-actions";

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.className = "edit-button";
    editButton.textContent = "Edit";

    const saveButton = document.createElement("button");
    saveButton.type = "button";
    saveButton.className = "save-button";
    saveButton.textContent = "Save";
    saveButton.hidden = true;

    const cancelButton = document.createElement("button");
    cancelButton.type = "button";
    cancelButton.className = "cancel-button";
    cancelButton.textContent = "Cancel";
    cancelButton.hidden = true;

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete-button";
    deleteButton.textContent = "Delete";

    checkbox.addEventListener("change", function () {
        listItem.classList.toggle("completed", checkbox.checked);
    });

    editButton.addEventListener("click", function () {
        editInput.value = taskLabel.textContent;
        taskLabel.hidden = true;
        editInput.hidden = false;
        editButton.hidden = true;
        saveButton.hidden = false;
        cancelButton.hidden = false;
        editInput.focus();
    });

    saveButton.addEventListener("click", function () {
        const updatedText = editInput.value.trim();

        if (updatedText === "") {
            editInput.focus();
            return;
        }

        taskLabel.textContent = updatedText;
        closeEditor();
    });

    cancelButton.addEventListener("click", closeEditor);

    editInput.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            saveButton.click();
        }

        if (event.key === "Escape") {
            closeEditor();
        }
    });

    deleteButton.addEventListener("click", function () {
        listItem.remove();
    });

    function closeEditor() {
        taskLabel.hidden = false;
        editInput.hidden = true;
        editButton.hidden = false;
        saveButton.hidden = true;
        cancelButton.hidden = true;
    }

    actions.append(editButton, saveButton, cancelButton, deleteButton);
    listItem.append(checkbox, taskLabel, editInput, actions);

    return listItem;
}

function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        taskInput.focus();
        return;
    }

    taskList.appendChild(createTaskItem(taskText));
    taskInput.value = "";
    taskInput.focus();
}

addButton.addEventListener("click", addTask);

taskInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        addTask();
    }
});
