const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");
const completedCounter = document.getElementById("completed-counter");
const uncompletedCounter = document.getElementById("uncompleted-counter");
const deleteAllButton = document.getElementById("delete-all-button");

function updateCounters(){
    const completedTasks = document.querySelectorAll(".completed").length;
    const uncompletedTasks = document.querySelectorAll("li:not(.completed)").length;

    completedCounter.textContent = completedTasks;
    uncompletedCounter.textContent = uncompletedTasks;
}

function updateDeleteAllButton() {
    if (listContainer.children.length > 0) {
        deleteAllButton.style.display = "inline-block";
    } else {
        deleteAllButton.style.display = "none";
    }
}

function addTask(){
    const task = inputBox.value.trim();
    if (!task){
        alert("Please write down a task");
        return;
    }

    const li = document.createElement("li");
    li.innerHTML = `
        <label>
            <input type="checkbox">
            <span class="task-text">${task}</span>
        </label>
        <span class="delete-btn">Delete</span>
        <span class="edit-btn">Edit</span>
    `;

    listContainer.appendChild(li);
    inputBox.value = "";

    const checkbox = li.querySelector("input");
    const editBtn = li.querySelector(".edit-btn");
    const taskSpan = li.querySelector(".task-text");
    const deleteBtn = li.querySelector(".delete-btn");

    checkbox.addEventListener("click", function(){
        li.classList.toggle("completed", checkbox.checked);
        updateCounters();
    });

    editBtn.addEventListener("click", function(){
        const originalText = taskSpan.textContent;
        taskSpan.setAttribute("contenteditable", "true");
        taskSpan.focus();

        taskSpan.addEventListener("keydown", function(event) {
            if (event.key === "Enter") {
                event.preventDefault();
                if (taskSpan.textContent.trim() !== "") {
                    taskSpan.removeAttribute("contenteditable");
                } else {
                    taskSpan.textContent = originalText;
                    taskSpan.removeAttribute("contenteditable");
                }
                updateCounters();
            }
        });

        taskSpan.addEventListener("blur", function() {
            if (taskSpan.textContent.trim() !== "") {
                taskSpan.removeAttribute("contenteditable");
            } else {
                taskSpan.textContent = originalText;
                taskSpan.removeAttribute("contenteditable");
            }
            updateCounters();
        });
    });

    deleteBtn.addEventListener("click", function(){
        if(confirm("Are you sure you want to delete this task?")){
            li.remove();
            updateCounters();
            updateDeleteAllButton();
        }
    });

    updateCounters();
    updateDeleteAllButton();
}

inputBox.addEventListener("keydown", function(event){
    if(event.key === "Enter"){
        addTask();
    }
});

deleteAllButton.addEventListener("click", function () {
    if (confirm("Are you sure you want to delete all tasks?")) {
        listContainer.innerHTML = "";
        updateCounters();
        updateDeleteAllButton();
    }
});
