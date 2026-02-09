let firstNumber = [] ;
let secondNumber = [];
let operator;

let a = [];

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
            return add(num1, num2);
        case "-":
            return subtract(num1, num2);
        case "*":            
            return multiply(num1, num2);
        case "/":           
            return divide(num1, num2);
    }
};

// Number input functions

function clearInput () {
    display.textContent = a.join("")
    a = [];
};


// Create calculator Display

const container = document.querySelector(".container");
const operators = document.querySelector(".operators");
const numbers = document.querySelector(".numbers");
const display = document.querySelector(".display")
const symbols = ["/", "*", "+", "-"];
const num = [7,8,9,4,5,6,1,2,3,0]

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
}

let equal = document.createElement("button");
equal.textContent = "=";
equal.className = "equal";
numbers.appendChild(equal);

let clear = document.createElement("button");
clear.textContent = "C";
clear.className = "clear";
operators.appendChild(clear);

// Adding events 

const todosBotao = document.querySelectorAll("button");

const eventoClicando = (event) => {
    switch (event.target.className) {
        case "numKey":
            a.push(event.target.textContent);
            display.textContent = a.join("");
            break;

        case "operator":
            operator = event.target.textContent;
            display.textContent = operator;
            firstNumber = parseInt(a.join(""));
            clearInput();
            break;

        case "equal":
            secondNumber = parseInt(a.join(""));
            console.log(secondNumber)
            clearInput();
            result = operate(firstNumber, operator, secondNumber);
            display.textContent = result;
            break;

        case "clear":
            clearInput();
            display.textContent = "0";
    }

};

todosBotao.forEach(botao => {
    botao.addEventListener("click", eventoClicando)
})