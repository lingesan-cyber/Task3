const calculatorDisplay = document.getElementById('display-output');
const buttonContainer = document.querySelector('.buttons-layout');

let num1 = null; 
let operation = null; 
let shouldResetScreen = false; 

function handleNumber(number) {
    if (shouldResetScreen) {
        calculatorDisplay.value = number;
        shouldResetScreen = false;
    } else {
        if (calculatorDisplay.value === '0') {
            calculatorDisplay.value = number;
        } else {
            calculatorDisplay.value += number;
        }
    }
}

function handleDecimal() {
    if (!calculatorDisplay.value.includes('.')) {
        calculatorDisplay.value += '.';
    }
}

function backspace() {
    if (shouldResetScreen) {
        return;
    }
    
    let currentDisplay = calculatorDisplay.value;
    
    if (currentDisplay.length === 1 || currentDisplay === 'Error') {
        calculatorDisplay.value = '0';
    } else {
        calculatorDisplay.value = currentDisplay.slice(0, -1);
    }
}

function calculate(n1, op, n2) {
    if (op === '+') {
        return n1 + n2;
    } else if (op === '-') {
        return n1 - n2;
    } else if (op === '*') {
        return n1 * n2;
    } else if (op === '/') {
        if (n2 === 0) return 'Error';
        return n1 / n2;
    }
    return n2;
}

function handleOperator(nextOp) {
    const inputValue = parseFloat(calculatorDisplay.value);

    if (num1 === null) {
        num1 = inputValue;
    } else if (operation) {
        const result = calculate(num1, operation, inputValue);
        
        calculatorDisplay.value = String(result);
        num1 = result;
    }

    shouldResetScreen = true;
    operation = nextOp;
}

function resetAll() {
    num1 = null;
    operation = null;
    shouldResetScreen = false;
    calculatorDisplay.value = '0';
}

buttonContainer.addEventListener('click', (event) => {
    const button = event.target;

    if (button.tagName !== 'BUTTON') {
        return;
    }
    
    if (button.dataset.op) {
        const action = button.dataset.op;

        if (action === '.') {
            handleDecimal();
        } else if (action === 'equals') {
            handleOperator(operation);
            operation = null;
        } else {
            handleOperator(action);
        }
    } 
    else if (button.id === 'clear-button') {
        resetAll();
    }
    else if (button.id === 'backspace-button') {
        backspace();
    }
    else {
        handleNumber(button.textContent);
    }
});