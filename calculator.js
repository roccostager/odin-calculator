// Referencing HTML elements
const stored_field = document.getElementById('stored-field');
const entered_field = document.getElementById('entered-field');

// Button pressing behaviour
const buttons_container = document.querySelector('.buttons-container');
buttons_container.addEventListener('click', (e) => {
    const func_to_call = {number, controller, operator}[e.target.name];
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
function operate() {
    if (!operation) return;
    return {add, subtract, multiply, divide}[operation]();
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
const add = function() {
    if (!(stored && entered)) return;
    return stored + entered;
}

const subtract = function() {
    if (!(stored && entered)) return;
    return stored - entered;
}

const multiply = function() {
    if (!(stored && entered)) return;
    return stored * entered;
}

const divide = function () {
    if (!(stored && entered)) return;
    return stored / entered;
}