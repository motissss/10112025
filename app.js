const start = document.getElementById("start");
const end = document.getElementById("end");
const p = document.getElementById("output");
const button = document.getElementById("button");
const ul = document.getElementById("history");

button.addEventListener("click", getNumbers);

function getNumbers() {
    let value1 = parseInt(start.value);
    let value2 = parseInt(end.value);
    p.innerHTML = "";
    while (value1 <= value2) {
        p.innerHTML += value1 + ",";
        value1++;
    }
    history(value1, value2);
}
function history() {
    const record = document.createElement("li");
    const destroy = document.createElement("button");
    destroy.innerText = "Delete";
    record.innerHTML = "From " + start.value + " to " + end.value;

    destroy.addEventListener("click", function () {
        ul.removeChild(record);
        ul.removeChild(destroy)
    });
    ul.appendChild(record);
    ul.appendChild(destroy);


}

