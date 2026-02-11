function add(num1, num2) {
    return num1 + num2;
};

function subtract(num1, num2) {
    return num1 - num2;
};

function multiply(num1, num2) {
    return num1 * num2;
};

function divide(num1, num2) {
    if (num2 === 0) {
        return display.textContent = "Zero divison error";
        
    }
    return num1 / num2;
};

let firstNumber = 0;
let secondNumber = 0;
let operator = null;

function operate(num1, num2, operator) {
    switch (operator) {
        case "+":
            return add(num1,num2);
        case "-":
            return subtract(num1,num2);
        case "*":
            return multiply(num1,num2);
        case "/":
            return divide(num1,num2);                        
    };
};


function clearInput () {
    memory = [];
    firstNumber = 0;
    secondNumber = 0;
    result = 0;
    operator = null;
}


// Creating calculator layout

const container = document.querySelector(".container");
const operators = document.querySelector(".operators");
const numbers = document.querySelector(".numbers");
const display = document.querySelector(".display")
const symbols = ["/", "*", "+", "-"];
const num = [7,8,9,4,5,6,1,2,3,0]

let clear = document.createElement("button");
clear.textContent = "C";
clear.className = "clear";
operators.appendChild(clear);

for (let i = 0; i < 4; i++) {
    let btn = document.createElement("button");
    btn.textContent = `${symbols[0 + i]}`;
    btn.value = btn.textContent;
    btn.className = "operator";
    operators.appendChild(btn);
};

for (let i = 0; i <= 9; i++) {
    let btn = document.createElement("button");
    btn.textContent = `${[num[ 0 + i]]}`;
    btn.value = btn.textContent;
    btn.className = "numKey";
    numbers.appendChild(btn);
    
    if(btn.textContent === "0") {
        btn.style.width = "66.6%";
    };
};

let equal = document.createElement("button");
equal.textContent = "=";
equal.className = "equal";
equal.style.fontSize = "16px"
equal.style.backgroundColor = "rgb(248, 183, 63)";
numbers.appendChild(equal);

let memory = [];

function operations (event) {
    switch (event.target.className) {
        case "numKey":
            memory.push(event.target.textContent);
            display.textContent = memory.join("");
            operator === null ? firstNumber = parseInt(memory.join("")) : secondNumber = parseInt(memory.join(""));
            console.log("primeiro", firstNumber);
            console.log("segundo", secondNumber);
            break;

        case "operator":
            if (operator != null) {
                result = operate(firstNumber, secondNumber, operator);
                display.textContent = result;
                firstNumber = result;
            };

            operator = event.target.textContent;
            memory = [];
            break;

        case "equal":
            result = operate(firstNumber, secondNumber, operator);
            display.textContent = result;
            clearInput();
            break;
        
        case "clear":
            clearInput();
            display.textContent = "0";
    };
}; 

const allButtons = document.querySelectorAll("button");

allButtons.forEach((button) => {
    button.addEventListener("click", operations);
});
