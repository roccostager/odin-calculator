// Referencing HTML elements
const stored_field = document.getElementById('stored-field');
const entered_field = document.getElementById('entered-field');

// Button pressing behaviour
const buttons_container = document.querySelector('.buttons-container');
buttons_container.addEventListener('click', (e) => {
    const func_to_call = {number, controller, operator, evaluate}[e.target.name];
    if (func_to_call) func_to_call(e.target.value);
})

// Functions for buttons
const number = function(value) {
    if (entered.length < MAX_LENGTH) {
        entered += value;
        updateDisplay();
    }
}

const controller = function(value) {
    if (value == 'ac') {
        stored = null;
        entered = '';
        operation = '';
    }
    updateDisplay();
}

const operator = function(value) {
    operation = value;

    const entered_val = parseFloat(entered);
    if (entered_val) {
        stored = entered_val;
        entered = '';
        updateDisplay();
    } else {
        controller('ac');
        updateDisplay(true);  // Display error message
    }
}

const evaluate = function() {
    const entered_val = parseFloat(entered);
    console.log('function called', stored, entered_val, operation);
    if (!(stored && entered_val && operation)) return;
    

    stored = operate(stored, entered_val);
    entered = '';
    operation = '';

    updateDisplay();
}

// Variables for values and operators
let stored = null;
let entered = '';
let operation = '';

// Constant
const MAX_LENGTH = 10;
const operation_symbols = {
    'add': '+',
    'subtract': '-',
    'multiply': '*',
    'divide': '/',
};

// Operate function
function operate(num1, num2) {
    if (!operation) return;
    return {add, subtract, multiply, divide}[operation](num1, num2);
}

function updateDisplay(calc_error) {
    console.log(entered);
    entered_field.innerText = calc_error ? 'ERROR!' : entered;
    
    let display_string = stored ? `${stored}` : '';
    console.log(operation);
    if (operation) display_string += operation_symbols[operation];

    entered_field.innerText = entered;
    stored_field.innerText = display_string;
}

// Math Operations
const add = function(num1, num2) {
    if (!(num1 && num2)) return;
    return num1 + num2;
}

const subtract = function(num1, num2) {
    if (!(num1 && num2)) return;
    return num1 - num2;
}

const multiply = function(num1, num2) {
    if (!(num1 && num2)) return;
    return num1 * num2;
}

const divide = function (num1, num2) {
    if (!(num1 && num2)) return;
    return num1 / num2;
}