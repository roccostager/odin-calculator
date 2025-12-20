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
        if ((operation === '' && entered === '')) stored = null, memory = '';
        entered += value;
        updateDisplay();
    }
}

const controller = function(value) {
    if (value == 'ac') {
        stored = null;
        entered = '';
        operation = '';
        memory = '';
    } else if (value == 'del') {
        entered = entered.slice(0, -1);
    }
    updateDisplay();
}

const operator = function(value) {
    if (operation) {
        evaluate();
        operation = value;
        updateDisplay();
    } else {
        operation = value;

        const entered_val = parseFloat(entered);
        console.log(entered_val);
        if (entered_val) {
            stored = entered_val;
            entered = '';
            updateDisplay();
        } else if (stored) {
            memory = '';
            updateDisplay();
        } else {
            controller('ac');
            updateDisplay(true);  // Display error message
        }
    }
}

const evaluate = function(remember) {
    const entered_val = parseFloat(entered);
    console.log(entered_val);
    if (!(stored && (entered_val || entered_val === 0) && operation)) return;
    
    memory = remember ? `${stored}${operation_symbols[operation]}${entered_val}=` : '';

    stored = operate(stored, entered_val);
    entered = '';
    operation = '';

    updateDisplay();
}

// Variables for values and operators
let stored = null;
let entered = '';
let operation = '';

let memory = '';

// Constant
const MAX_LENGTH = 10;
const operation_symbols = {
    'add': '+',
    'subtract': '-',
    'multiply': '*',
    'divide': '/',
    'power': '^',
};

// Operate function
function operate(num1, num2) {
    if (!operation) return;
    return {add, subtract, multiply, divide, power}[operation](num1, num2);
}

function updateDisplay(calc_error) {
    entered_field.innerText = calc_error ? 'ERROR!' : entered;
    
    let display_string = stored ? `${stored}` : '';
    if (operation) display_string += operation_symbols[operation];

    entered_field.innerText = memory ? stored : entered;
    stored_field.innerText = memory ? memory : display_string;
}

// Math Operations
const add = function(num1, num2) {
    return num1 + num2;
}

const subtract = function(num1, num2) {
    return num1 - num2;
}

const multiply = function(num1, num2) {
    return num1 * num2;
}

const divide = function (num1, num2) {
    return num1 / num2;
}

const power = function (num1, num2) {
    return num1 ** num2;
}