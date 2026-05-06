//states

let taskList = [];
let currentFilter = "all";
let darkMode = false;





//render function based on state 


function renderTasks() {



    //updating the count 
    let countElement = document.getElementById('task-Count');
    let activeTaskCount = 0;
    for (let i = 0; i < taskList.length; i++) {
        if (taskList[i].completed === false)
            activeTaskCount++;
    };
    countElement.innerHTML = `${activeTaskCount} task${activeTaskCount <= 1 ? "" : "s"} remaining`;

    //updating css fot the filter buttons 
    let messageElement = document.getElementById("emptyMessage");
    let allBtn = document.getElementById("filter-All");
    let activeBtn = document.getElementById("filter-Active");
    let completedBtn = document.getElementById("filter-Completed");
    let count = 0;
    messageElement.innerHTML = "";

    //updating theme
    function theme() {
        let mainContainer = document.getElementById("main-container");
        if (darkMode === true) {
            document.body.classList.add("dark");
            mainContainer.classList.add("dark");
        }
        else {
            document.body.classList.remove("dark");
            mainContainer.classList.remove("dark");

        }

    }


    //render css function renders the css of the filters 
    function rendercss() {
        if (currentFilter === "all") {
            allBtn.classList.add("active");
            activeBtn.classList.remove("active");
            completedBtn.classList.remove("active");
        }
        else if (currentFilter === "active") {
            allBtn.classList.remove("active");
            activeBtn.classList.add("active");
            completedBtn.classList.remove("active");
        }
        else if (currentFilter === "completed") {
            allBtn.classList.remove("active");
            activeBtn.classList.remove("active");
            completedBtn.classList.add("active");
        }
        function renderFilterCount() {
            let allCount = document.getElementById("all-count");
            let activeCount = document.getElementById("active-count");
            let completedCount = document.getElementById("completed-count");

            count = 0;
            allCount.innerHTML = `(${taskList.length})`

            for (let i = 0; i < taskList.length; i++) {
                if (taskList[i].completed === false) {
                    count++;
                }
            }
            activeCount.innerHTML = `(${count})`;
            count = 0;

            for (let i = 0; i < taskList.length; i++) {
                if (taskList[i].completed === true) {
                    count++;
                }
            }
            completedCount.innerHTML = `(${count})`;

        }
        renderFilterCount();
    }


    //render message function renders the message 
    function renderMessage() {
        destroy();

        if (currentFilter === "all") {
            messageElement.innerHTML = "Add your first task";
        }
        else if (currentFilter === "active") {
            messageElement.innerHTML = "No active tasks";
        }
        else if (currentFilter === "completed") {
            messageElement.innerHTML = "Finish a task to see it here";
        }
    }


    let taskContainer = document.getElementById("dummy");
    function destroy() {
        taskContainer.innerHTML = "";
    }

    //function for inserting the tasks into the html
    function renderTaskList(list) {
        //removes content so things can be built from first 
        destroy();

        for (let i = 0; i < list.length; i++) {
            let task = list[i];
            

            let taskDiv = document.createElement("div");
            taskDiv.className = "task";

            let taskLeft = document.createElement("div");
            taskLeft.className = "task-left";

            let checkBox = document.createElement("input");
            checkBox.type = "checkbox";
            checkBox.className = "check-box";
            checkBox.dataset.id = task.id;
            checkBox.checked = task.completed; 

            let span = document.createElement("span");
            span.className = "task-text";
            span.textContent = task.taskName;

            if(task.completed){
                span.classList.add("linethrough");
            }

            let deletebtn = document.createElement("button");
            deletebtn.className = "delete-btn";
            deletebtn.type = "button";
            deletebtn.dataset.id = task.id;
            deletebtn.textContent = "🗑";

            taskLeft.appendChild(checkBox);
            taskLeft.appendChild(span);

            taskDiv.appendChild(taskLeft);
            taskDiv.appendChild(deletebtn);

            taskContainer.appendChild(taskDiv);


        }


        

    }


    //function call for renderfilters 
    rendercss();
    theme();
    let filteredTask = taskList.filter(task => {
        if (currentFilter === "all") return true;
        if (currentFilter === "active") return !task.completed;
        if (currentFilter === "completed") return task.completed;
    });

    if (filteredTask.length === 0) {
        messageElement.style.display = "block";
        renderMessage();
    }
    else {
        messageElement.style.display = "none";
        renderTaskList(filteredTask);
        attachCheckboxEvents();
    }

}




//EVENTS



//loacal storage
//this function updates or sets the values of a state to the local storage
function saveData() {
    localStorage.setItem("taskArray", JSON.stringify(taskList));
    localStorage.setItem("filter", currentFilter);
    localStorage.setItem("mode", darkMode);
}


//rendering based on any past data that was stored
function loadData() {
    let storedTasks = localStorage.getItem("taskArray");
    let storedFilter = localStorage.getItem("filter");
    let storedTheme = localStorage.getItem("mode");

    if (storedTasks) {
        taskList = JSON.parse(storedTasks);
    }

    if (storedFilter) {
        currentFilter = storedFilter;
    }

    if (storedTheme) {
        darkMode = storedTheme === "true";
    }
}
//this function call loads the data once 
loadData();
renderTasks();




//listening to buttons 
let buttons = document.getElementsByClassName('btn');
for (let i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener('click', function () {
        if (this.id === "filter-All") {
            currentFilter = "all";
        }
        else if (this.id === "filter-Active") {
            currentFilter = "active";
        }
        else if (this.id === "filter-Completed") {
            currentFilter = "completed";
        }
        saveData();
        renderTasks();
    }

    )

}

//reciving tasks and adding them to the array 

let form = document.getElementById("task-input");
let input = document.getElementById("enter-task");

form.addEventListener('submit', function (e) {
    e.preventDefault();

    let taskText = input.value;

    if (taskText.trim() === "") {
        return;
    } else {

    }
    taskList.push(
        { id: Date.now(), taskName: taskText, completed: false }
    );
    saveData();
    renderTasks();
    input.value = "";
});


//checkbox and deletebtn logic
function attachCheckboxEvents() {

    let deleteBtn = document.getElementsByClassName("delete-btn");
    let checkBox = document.getElementsByClassName("check-box");

    for (let i = 0; i < checkBox.length; i++) {
        checkBox[i].addEventListener("change", function () {
            let idd = Number(this.dataset.id);
            let search = taskList.find(function (search) {
                return search.id === idd;
            });
            search.completed = this.checked;
            saveData();
            renderTasks();

        })
    }

    for (let i = 0; i < deleteBtn.length; i++) {
        deleteBtn[i].addEventListener("click", function () {
            let idd = Number(this.dataset.id);
            taskList = taskList.filter(function (search) {
                return search.id != idd;
            }
            );
            saveData();
            renderTasks();
        })
    }
}


//event listener to switch theme 
let mode = document.getElementById("theme");
mode.addEventListener("click", function () {
    darkMode = !darkMode;
    saveData();
    renderTasks();
})