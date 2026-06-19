/**
 * Calculator Page JavaScript
 * Handles calculator functionality including basic operations and history
 */

// Calculator state
let currentValue = '0';
let previousValue = '';
let operation = null;
let shouldResetDisplay = false;
let history = [];

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Get calculator display
    const display = document.getElementById('calculatorDisplay');
    
    // Get all calculator buttons
    const buttons = document.querySelectorAll('.calculator-btn');
    
    // Add click event listener to each button
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            const value = this.getAttribute('data-value');
            const action = this.getAttribute('data-action');
            
            if (value !== null) {
                // Handle number input
                handleNumberInput(value);
            } else if (action !== null) {
                // Handle operator/action input
                handleAction(action);
            }
            
            // Update display
            updateDisplay();
        });
    });
    
    // Clear history button
    const clearHistoryBtn = document.getElementById('clearHistoryBtn');
    if (clearHistoryBtn) {
        clearHistoryBtn.addEventListener('click', clearHistory);
    }
    
    // Keyboard support
    document.addEventListener('keydown', function(e) {
        const key = e.key;
        
        // Number keys
        if (key >= '0' && key <= '9') {
            handleNumberInput(key);
            updateDisplay();
        }
        
        // Decimal point
        if (key === '.') {
            handleAction('decimal');
            updateDisplay();
        }
        
        // Operators
        if (key === '+') {
            handleAction('add');
            updateDisplay();
        }
        if (key === '-') {
            handleAction('subtract');
            updateDisplay();
        }
        if (key === '*') {
            handleAction('multiply');
            updateDisplay();
        }
        if (key === '/') {
            e.preventDefault(); // Prevent quick find in Firefox
            handleAction('divide');
            updateDisplay();
        }
        
        // Equals
        if (key === 'Enter' || key === '=') {
            e.preventDefault();
            handleAction('equals');
            updateDisplay();
        }
        
        // Clear
        if (key === 'Escape' || key === 'c' || key === 'C') {
            handleAction('clear');
            updateDisplay();
        }
        
        // Backspace
        if (key === 'Backspace') {
            handleAction('backspace');
            updateDisplay();
        }
        
        // Percent
        if (key === '%') {
            handleAction('percent');
            updateDisplay();
        }
    });
    
    // Console message to confirm script loaded
    console.log('Calculator JavaScript loaded successfully');
});

/**
 * Handle number input
 * @param {string} number - The number to input
 */
function handleNumberInput(number) {
    if (shouldResetDisplay) {
        currentValue = number;
        shouldResetDisplay = false;
    } else {
        if (currentValue === '0' && number !== '.') {
            currentValue = number;
        } else if (currentValue.length < 15) {
            // Limit display to 15 characters
            currentValue += number;
        }
    }
}

/**
 * Handle calculator actions/operations
 * @param {string} action - The action to perform
 */
function handleAction(action) {
    switch (action) {
        case 'clear':
            clearCalculator();
            break;
            
        case 'backspace':
            if (currentValue.length > 1) {
                currentValue = currentValue.slice(0, -1);
            } else {
                currentValue = '0';
            }
            break;
            
        case 'decimal':
            if (!currentValue.includes('.')) {
                currentValue += '.';
            }
            break;
            
        case 'sign':
            if (currentValue !== '0') {
                if (currentValue.startsWith('-')) {
                    currentValue = currentValue.slice(1);
                } else {
                    currentValue = '-' + currentValue;
                }
            }
            break;
            
        case 'percent':
            currentValue = (parseFloat(currentValue) / 100).toString();
            break;
            
        case 'add':
        case 'subtract':
        case 'multiply':
        case 'divide':
            if (operation !== null && !shouldResetDisplay) {
                calculate();
            }
            previousValue = currentValue;
            operation = action;
            shouldResetDisplay = true;
            break;
            
        case 'equals':
            if (operation !== null) {
                calculate();
                operation = null;
                shouldResetDisplay = true;
            }
            break;
    }
}

/**
 * Perform the calculation based on current operation
 */
function calculate() {
    const prev = parseFloat(previousValue);
    const current = parseFloat(currentValue);
    let result;
    
    switch (operation) {
        case 'add':
            result = prev + current;
            break;
        case 'subtract':
            result = prev - current;
            break;
        case 'multiply':
            result = prev * current;
            break;
        case 'divide':
            if (current === 0) {
                result = 'Error';
            } else {
                result = prev / current;
            }
            break;
        default:
            return;
    }
    
    // Format result
    if (result === 'Error') {
        currentValue = 'Error';
    } else {
        // Round to avoid floating point errors
        result = Math.round(result * 1000000000) / 1000000000;
        currentValue = result.toString();
        
        // Add to history
        addToHistory(previousValue, operation, current, result);
    }
    
    previousValue = '';
}

/**
 * Clear the calculator
 */
function clearCalculator() {
    currentValue = '0';
    previousValue = '';
    operation = null;
    shouldResetDisplay = false;
}

/**
 * Update the calculator display
 */
function updateDisplay() {
    const display = document.getElementById('calculatorDisplay');
    if (display) {
        display.textContent = currentValue;
    }
}

/**
 * Add calculation to history
 * @param {number} prev - Previous value
 * @param {string} op - Operation
 * @param {number} current - Current value
 * @param {number} result - Result
 */
function addToHistory(prev, op, current, result) {
    const operatorSymbols = {
        'add': '+',
        'subtract': '−',
        'multiply': '×',
        'divide': '÷'
    };
    
    const calculation = `${prev} ${operatorSymbols[op]} ${current} = ${result}`;
    history.unshift(calculation);
    
    // Keep only last 10 calculations
    if (history.length > 10) {
        history.pop();
    }
    
    updateHistoryDisplay();
}

/**
 * Update the history display
 */
function updateHistoryDisplay() {
    const historyElement = document.getElementById('calculatorHistory');
    
    if (historyElement) {
        if (history.length === 0) {
            historyElement.innerHTML = '<p class="text-muted mb-0">No calculations yet</p>';
        } else {
            let historyHTML = '<ul class="list-unstyled mb-0">';
            history.forEach((calc, index) => {
                historyHTML += `<li class="mb-1">${calc}</li>`;
            });
            historyHTML += '</ul>';
            historyElement.innerHTML = historyHTML;
        }
    }
}

/**
 * Clear calculation history
 */
function clearHistory() {
    history = [];
    updateHistoryDisplay();
    console.log('History cleared');
}

/**
 * Get current calculator value
 * @returns {string} Current value
 */
function getCurrentValue() {
    return currentValue;
}

/**
 * Set calculator value programmatically
 * @param {string} value - Value to set
 */
function setCurrentValue(value) {
    currentValue = value;
    updateDisplay();
}
