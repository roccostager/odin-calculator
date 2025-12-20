// Referencing HTML elements
const stored_field = document.getElementById('stored-field');
const entered_field = document.getElementById('entered-field');

// Button pressing behaviour
const buttons_container = document.querySelector('.buttons-container');
buttons_container.addEventListener('click', (e) => {
    const func_to_call = {number, controller}[e.target.name];
    if (func_to_call) func_to_call(e.target.value);
})

// Functions for buttons
const number = function(value) {
    if (entered.str.length < MAX_LENGTH) {
        entered.str += value;
        updateDisplay();
    }
}

const controller = function(value) {
    if (value == 'ac') {
        stored = { str: '', val: null };
        entered = { str: '', val: null };
        operation = '';
    }

    updateDisplay();
}

// Variables for values and operators
let stored = { str: '', val: null };
let entered = { str: '', val: null };
let operation = '';

// Constant
const MAX_LENGTH = 10;

// Operate function
function operate() {
    if (!operation) return;
    return {add, subtract, multiply, divide}[operation]();
}

function updateDisplay() {
    entered_field.innerText = entered.str;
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