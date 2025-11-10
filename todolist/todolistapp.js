const taskInput = document.getElementById("task");
const fromInput = document.getElementById("dfrom");
const toInput = document.getElementById("dto");
const create = document.getElementById("create");
const taskList = document.getElementById("taskList");

create.addEventListener("click", () => {
    const task = taskInput.value.trim();
    const dfrom = fromInput.value;
    const dto = toInput.value;
    const li = document.createElement("li");
    li.innerHTML = `<strong>${task}</strong>: <small>From: ${dfrom || "N/A"} → To: ${dto || "N/A"}</small><input type="checkbox" id="done">`;
    taskList.appendChild(li);

    taskInput.value = "";
    fromInput.value = "";
    toInput.value = "";
});