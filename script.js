const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const filterBtns = document.querySelectorAll(".filter-btn");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";

function saveTasks(){
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks(){

  taskList.innerHTML = "";

  let filteredTasks = tasks.filter(task => {

    if(currentFilter === "active"){
      return !task.completed;
    }

    if(currentFilter === "completed"){
      return task.completed;
    }

    return true;
  });

  filteredTasks.forEach((task,index) => {

    const li = document.createElement("li");

    if(task.completed){
      li.classList.add("completed");
    }

    li.innerHTML = `
      <span>${task.text}</span>

      <div class="actions">
        <button onclick="toggleTask(${index})">✔</button>
        <button onclick="deleteTask(${index})">❌</button>
      </div>
    `;

    taskList.appendChild(li);

  });

}

function addTask(){

  const taskText = taskInput.value.trim();

  if(taskText === ""){
    alert("Enter a task");
    return;
  }

  tasks.push({
    text: taskText,
    completed:false
  });

  saveTasks();
  renderTasks();

  taskInput.value = "";
}

function toggleTask(index){

  tasks[index].completed = !tasks[index].completed;

  saveTasks();
  renderTasks();
}

function deleteTask(index){

  tasks.splice(index,1);

  saveTasks();
  renderTasks();
}

addBtn.addEventListener("click", addTask);

filterBtns.forEach(button => {

  button.addEventListener("click", () => {

    document
      .querySelector(".filter-btn.active")
      .classList.remove("active");

    button.classList.add("active");

    currentFilter = button.dataset.filter;

    renderTasks();

  });

});

renderTasks();
