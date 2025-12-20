
// Variables for values and operators
let stored = null;
let entered = null;
let operation = null;

// Operate function
function operate() {
    if (!operation) return;
    return {add, subtract, multiply, divide}[operation]();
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