// Basic operators

function add (a, b) {
    return a + b;
};

function subtract (a, b) {
    return a - b;
};

function multiply (a, b) {
    return a * b
};

function divide (a, b) {
    if (b === 0) {
        return "Zero division cannot be allowed."
    };
    return a / b;
}

function operate(num1, oper, num2) {
    switch (oper) {
        case "+":
            add(num1, num2);
            break;
        case "-":
            subtract(num1, num2);
            break;
        case "*":
            multiply(num1, num2);
            break;
        case "/":
            divide(num1, num2);
            break;
    }
};


let firstNumber;
let secondNumber;
let operator;


// Calculator Display

const container = document.querySelector(".container");

for (let i = 0; i < 18; i++) {
    let btn = document.createElement("button");
    btn.textContent = "N8";
    container.appendChild(btn);
}