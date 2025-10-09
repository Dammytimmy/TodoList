//Variables
const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");
const completedCounter = document.getElementById("completed-counter");
const uncompletedCounter = document.getElementById("uncompleted-counter");


// Add Task
function addTask(){
    const task = inputBox.value.trim();
    if(!task){
        alert("Please write down a task");
        return;
    }
    const li = document.createElement("li");
    li.innerHTML = `
    <label>
    <input type="checkbox"/>
    <span>${task}</span>
    </label>
    <span class="edit-btn">Edit</span>
    <span class="delete-btn">Delete</span>
    `;
    //Add list to the DOM
    listContainer.appendChild(li);
    inputBox.value = "";
    const checkBox = li.querySelector("input");
    const editBtn = li.querySelector(".edit-btn");
    const deleteBtn = li.querySelector(".delete-btn");
    const taskSpan = li.querySelector("span");

    //CheckBox Feature
    checkBox.addEventListener("click", () => {
        li.classList.toggle("completed", checkBox.checked);
        updateCounters();
    });

    //Edit Button Feature
    editBtn.addEventListener("click", () => {
        const update = prompt("Edit task: ", taskSpan.textContent);
        if(update !== null){
            taskSpan.textContent = update;
            li.classList.remove("completed"); //removes the styling after update
            checkBox.checked = false;
            updateCounters();
        }
    });

    //Delete Button Feature
    deleteBtn.addEventListener("click", () => {
        if(confirm("Are you sure you want to delete this task?")){
            li.remove();
            updateCounters();
        }        
    });
}

//Update Counters
function updateCounters(){
    const completedTasks = document.querySelectorAll(".completed").length;
    const uncompletedTasks = document.querySelectorAll("li:not(.completed)").length;
    completedCounter.textContent = completedTasks;
    uncompletedCounter.textContent = uncompletedTasks;
    
}
