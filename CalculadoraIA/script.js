let currentInput = '0';
let operator = null;
let previousValue = null;
let waitingForOperand = false;

const display = document.getElementById('display');

function updateDisplay() {
    display.value = currentInput;
}

function clearDisplay() {
    currentInput = '0';
    operator = null;
    previousValue = null;
    waitingForOperand = false;
    updateDisplay();
}

function backspace() {
    if (currentInput.length > 1 && currentInput !== 'Erro') {
        currentInput = currentInput.slice(0, -1);
    } else {
        currentInput = '0';
    }
    updateDisplay();
}

function appendNumber(num) {
    if (currentInput === 'Erro') {
        currentInput = '0';
    }
    
    if (waitingForOperand) {
        currentInput = num;
        waitingForOperand = false;
    } else {
        currentInput = currentInput === '0' ? num : currentInput + num;
    }
    updateDisplay();
}

function appendDecimal() {
    if (currentInput === 'Erro') {
        currentInput = '0';
    }
    
    if (waitingForOperand) {
        currentInput = '0.';
        waitingForOperand = false;
    } else if (currentInput.indexOf('.') === -1) {
        currentInput += '.';
    }
    updateDisplay();
}

function appendOperator(op) {
    const inputValue = parseFloat(currentInput);

    if (isNaN(inputValue)) {
        return;
    }

    if (previousValue === null) {
        previousValue = inputValue;
    } else if (operator) {
        const result = performCalculation(previousValue, inputValue, operator);
        currentInput = String(result);
        previousValue = result;
    }

    waitingForOperand = true;
    operator = op;
    updateDisplay();
}

function calculate() {
    const inputValue = parseFloat(currentInput);

    if (operator && previousValue !== null) {
        const result = performCalculation(previousValue, inputValue, operator);
        currentInput = String(result);
        operator = null;
        previousValue = null;
        waitingForOperand = true;
        updateDisplay();
    }
}

function performCalculation(firstValue, secondValue, op) {
    switch (op) {
        case '+':
            return firstValue + secondValue;
        case '-':
            return firstValue - secondValue;
        case '*':
            return firstValue * secondValue;
        case '/':
            return secondValue !== 0 ? firstValue / secondValue : 'Erro';
        case '**':
            return Math.pow(firstValue, secondValue);
        default:
            return secondValue;
    }
}

function applyFunction(func) {
    let value = parseFloat(currentInput);
    let result;

    if (isNaN(value) && func !== 'pi' && func !== 'e') {
        return;
    }

    switch (func) {
        case 'sin':
            result = Math.sin(value * Math.PI / 180);
            break;
        case 'cos':
            result = Math.cos(value * Math.PI / 180);
            break;
        case 'tan':
            result = Math.tan(value * Math.PI / 180);
            break;
        case 'log':
            result = value > 0 ? Math.log10(value) : 'Erro';
            break;
        case 'ln':
            result = value > 0 ? Math.log(value) : 'Erro';
            break;
        case 'sqrt':
            result = value >= 0 ? Math.sqrt(value) : 'Erro';
            break;
        case 'pow':
            result = Math.pow(value, 2);
            break;
        case 'power':
            previousValue = value;
            operator = '**';
            waitingForOperand = true;
            return;
        case 'pi':
            result = Math.PI;
            break;
        case 'e':
            result = Math.E;
            break;
        case 'percent':
            result = value / 100;
            break;
        default:
            return;
    }

    currentInput = String(result);
    waitingForOperand = true;
    updateDisplay();
}