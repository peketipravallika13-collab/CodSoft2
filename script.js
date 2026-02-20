const display = document.getElementById('result');
let currentInput = '0';
let previousInput = '';
let operator = null;
let shouldResetDisplay = false;

function updateDisplay() {
  display.value = currentInput;
}

function clear() {
  currentInput = '0';
  previousInput = '';
  operator = null;
  shouldResetDisplay = false;
  updateDisplay();
}

function deleteLast() {
  if (currentInput.length > 1) {
    currentInput = currentInput.slice(0, -1);
  } else {
    currentInput = '0';
  }
  updateDisplay();
}

function appendNumber(number) {
  if (currentInput === '0' || shouldResetDisplay) {
    currentInput = number;
    shouldResetDisplay = false;
  } else {
    currentInput += number;
  }
  updateDisplay();
}

function appendDecimal() {
  if (shouldResetDisplay) {
    currentInput = '0.';
    shouldResetDisplay = false;
  } else if (!currentInput.includes('.')) {
    currentInput += '.';
  }
  updateDisplay();
}

function chooseOperator(op) {
  if (currentInput === '') return;
  
  if (previousInput !== '') {
    calculate();
  }
  
  operator = op;
  previousInput = currentInput;
  shouldResetDisplay = true;
}

function calculate() {
  let result;
  const prev = parseFloat(previousInput);
  const curr = parseFloat(currentInput);
  
  if (isNaN(prev) || isNaN(curr)) return;
  
  switch (operator) {
    case '+':
      result = prev + curr;
      break;
    case '-':
      result = prev - curr;
      break;
    case '*':
      result = prev * curr;
      break;
    case '/':
      result = curr === 0 ? 'Error' : prev / curr;
      break;
    case '%':
      result = prev % curr;
      break;
    default:
      return;
  }
  
  currentInput = result.toString();
  operator = null;
  previousInput = '';
  shouldResetDisplay = true;
  updateDisplay();
}

// Event Listeners
document.querySelectorAll('.btn').forEach(button => {
  button.addEventListener('click', () => {
    const value = button.dataset.value;
    
    if (!isNaN(value)) {
      appendNumber(value);
    } else if (value === '.') {
      appendDecimal();
    } else if (['+', '-', '*', '/', '%'].includes(value)) {
      chooseOperator(value);
    } else if (value === '=') {
      calculate();
    } else if (value === 'C') {
      clear();
    } else if (value === '←') {
      deleteLast();
    }
  });
});

// Keyboard support (bonus)
document.addEventListener('keydown', e => {
  e.preventDefault();
  
  if (!isNaN(e.key)) appendNumber(e.key);
  if (e.key === '.') appendDecimal();
  if (e.key === 'Enter' || e.key === '=') calculate();
  if (['+', '-', '*', '/'].includes(e.key)) chooseOperator(e.key);
  if (e.key === 'Backspace') deleteLast();
  if (e.key === 'Escape' || e.key === 'c' || e.key === 'C') clear();
});