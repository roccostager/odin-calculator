// Referencing HTML elements
const stored_field = document.getElementById('stored-field');
const entered_field = document.getElementById('entered-field');

// Button pressing behaviour
const buttons_container = document.querySelector('.buttons-container');
buttons_container.addEventListener('click', (e) => {
    const sfx = new Audio(`audio/clack${Math.floor(3 * Math.random())}.mp3`);
    sfx.play();

    const func_to_call = {number, decimal, controller, operator, evaluate}[e.target.name];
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

const decimal = function(value) {
    if (entered.length < MAX_LENGTH) {
        if ((operation === '' && entered === '')) stored = null, memory = '';
        if (!entered.includes('.')) {
            entered += value;
            updateDisplay();
        }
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
        if (entered_val) {
            stored = entered_val;
            entered = '';
            updateDisplay();
        } else if (stored) {
            memory = '';
            updateDisplay();
        } else {
            controller('ac');
            updateDisplay('ERROR');  // Display error message
        }
    }
}

const evaluate = function(remember) {
    const entered_val = parseFloat(entered);
    if (!(stored && (entered_val || entered_val === 0) && operation)) {
        controller('ac');
        updateDisplay('ERROR');  // Display error message
        return;
    }

    const sfx = new Audio('audio/enter.mp3');
    sfx.play()
    
    memory = remember ? `${roundToDecimalPlaces(stored, ROUNDING_DECIMALS)}${operation_symbols[operation]}${roundToDecimalPlaces(entered_val, ROUNDING_DECIMALS)}=` : '';

    result = operate(stored, entered_val);
    if (result >= 10 ** MAX_LENGTH) {
        controller('ac');
        updateDisplay('OVERFLOW');  // Display error message
    } else {
        stored = result;
        entered = '';
        operation = '';

        updateDisplay();
    }
}

// Variables for values and operators
let stored = null;
let entered = '';
let operation = '';

let memory = '';

// Constant
const MAX_LENGTH = 10;
const ROUNDING_DECIMALS = 2;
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
    if (calc_error) {
        entered_field.innerText = `${calc_error}!`;
        const sfx = new Audio('audio/fail.mp3');
        sfx.play();
        return;
    } else {
        entered_field.innerText = entered;
    }
    
    let display_string = stored ? `${roundToDecimalPlaces(stored, ROUNDING_DECIMALS)}` : '';
    if (operation) display_string += operation_symbols[operation];

    entered_field.innerText = memory ? roundToDecimalPlaces(stored, ROUNDING_DECIMALS) : entered;
    stored_field.innerText = memory ? memory : display_string;
}

function roundToDecimalPlaces(number, decimals) {
    return number === '' ? '' : Math.round(number * 10**decimals)/10**decimals;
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