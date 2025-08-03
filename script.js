let listElement = document.querySelector("#app ul");
let inputElement = document.querySelector("#app input");
let buttonElement = document.querySelector("#app button");

let tasks = [];

function renderTasks() {
  listElement.innerHTML = "";

  tasks.map((todo) => {
    let liElement = document.createElement("li");
    let taskText = document.createTextNode(todo);

    let linkElement = document.createElement("a");
    linkElement.setAttribute("href", "#");

    let linkText = document.createTextNode("excluir");
    linkElement.appendChild(linkText);

    let posisao = tasks.indexOf(todo);

    linkElement.setAttribute("onclick", `deleteTask(${posisao})`);

    liElement.appendChild(taskText);
    liElement.appendChild(linkElement);
    listElement.appendChild(liElement);
  });
}

function addTasks() {
  if (inputElement.value === "") {
    alert("Digite uma tarefa");
    return false;
  } else {
    let newTask = inputElement.value;

    tasks.push(newTask);
    inputElement.value = "";
    renderTasks();
  }
}

buttonElement.onclick = addTasks;

function deleteTask(posisao) {
  alert("Task deletada com sucesso!");
  tasks.splice(posisao, 1);
  renderTasks();
}
