var num1 = Number(prompt("Enter number 1"));
var operator = prompt("Enter operator");
var num2 = Number(prompt("Enter number 2"));

var output = document.getElementById("output");

if (operator === "+") {
    output.innerHTML = num1 + num2;
} else if (operator === "-") {
    output.innerHTML = num1 - num2;
} else if (operator === "*") {
    output.innerHTML = num1 * num2;
} else if (operator === "/") {
    output.innerHTML = num1 / num2;
} else {
    output.innerHTML = "Invalid operator";
}