

var taskList = document.getElementById("taskList");
var tasks = [];
var taskInput = document.getElementById("task-input");
var addButton = document.getElementById("addBtn");
var deleteAllBtn = document.getElementById("deleteAllBtn");
var errorMsg = document.getElementById("errorMsg");


addButton.onclick = addTask;
taskInput.onkeypress = function (event) {
    if (event.key === "Enter") {
        addTask();
    }
};
deleteAllBtn.onclick = function () {
    if (tasks.length > 0) {
        tasks = [];
        renderTasks();
    }
};

function addTask() {
    var taskText = taskInput.value.trim();
    if (taskText === "") {
        errorMsg.textContent = "Please enter a task.";
        errorMsg.style.display = "block";
        return;
    }

    errorMsg.style.display = "none";
    tasks.push({ text: taskText, completed: false });
    taskInput.value = "";
    renderTasks();
}

function editTask(index) {
    var editModal = document.getElementById("editModal");
    var editInput = document.getElementById("editInput");
    var saveEditBtn = document.getElementById("saveEditBtn");
    var cancelEditBtn = document.getElementById("cancelEditBtn");

    editInput.value = tasks[index].text;
    editModal.style.display = "flex";

    saveEditBtn.onclick = function () {
        var newTaskText = editInput.value.trim();
        if (newTaskText !== "") {
            tasks[index].text = newTaskText;
            renderTasks();
            saveEditBtn.click();
            editModal.style.display = "none";
        }
    };
    cancelEditBtn.onclick = function () {
        editModal.style.display = "none";
    };
}

function deleteTask(index) {
    tasks.splice(index, 1);
    renderTasks();
}

function toggleComplete(index) {
    if (tasks[index].completed === true) {
        tasks[index].completed = false;
    } else {
        tasks[index].completed = true;
    }
    renderTasks();
}

function renderTasks() {
    taskList.innerHTML = "";
    for (var i = 0; i < tasks.length; i++) {
        var li = document.createElement("li");

        
        var checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = tasks[i].completed;
        checkbox.style.marginRight = "10px";
        checkbox.onclick = (function (idx) {
            return function () {
                toggleComplete(idx);
            };
        })(i);

      
        var span = document.createElement("span");
        span.textContent = tasks[i].text;
        if (tasks[i].completed) {
            span.className = "completed-task";
        }

        
        var editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.onclick = (function (idx) {
            return function () {
                editTask(idx);
            };
        })(i);

        
        var deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.onclick = (function (idx) {
            return function () {
                deleteTask(idx);
            };
        })(i);

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(editButton);
        li.appendChild(deleteButton);
        taskList.appendChild(li);
    }
}