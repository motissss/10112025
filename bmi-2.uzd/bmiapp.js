const weight = document.getElementById("weight");
const height = document.getElementById("height");
const result = document.getElementById("calculate");
const output = document.getElementById("result");
const category = document.getElementById("category");

result.addEventListener("click", getBMI);

function getBMI() {
    let kg = parseFloat(weight.value);
    let m = parseFloat(height.value);
    let bmi = kg / (m * m);
    output.innerHTML = bmi;
    if (bmi < 10) {
        category.innerHTML = "You are Dead";
    } else if (bmi < 18.5) {
        category.innerHTML = "You are Underweight";
    } else if (bmi >= 18.5 && bmi < 25) {
        category.innerHTML = "You are Healthy";
    } else if (bmi >= 25 && bmi < 30) {
        category.innerHTML = "You are Overweight";
    } else {
        category.innerHTML = "You are Obese";
    }
}
