
// Variables for values and operators
let stored = null;
let entered = null;
let operation = null;

// Math Operations
function add() {
    if (!(stored && entered)) return;
    return stored + entered;
}

function subtract() {
    if (!(stored && entered)) return;
    return stored - entered;
}

function multiply() {
    if (!(stored && entered)) return;
    return stored * entered;
}

function divide () {
    if (!(stored && entered)) return;
    return stored / entered;
}