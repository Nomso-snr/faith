// Get DOM elements
const decimalInput = document.getElementById('decimalInput');
const convertBtn = document.getElementById('convertBtn');
const resultContainer = document.getElementById('resultContainer');
const binaryDisplay = document.getElementById('binaryDisplay');

// Function to convert integer part to binary
function integerToBinary(num) {
    if (num === 0) return { binary: '0', steps: [] };
    let binary = '';
    let steps = [];
    let original = num;
    while (num > 0) {
        steps.push(`${num} ÷ 2 = ${Math.floor(num / 2)} r${num % 2}`);
        binary = (num % 2) + binary;
        num = Math.floor(num / 2);
    }
    return { binary, steps };
}

// Function to convert decimal part to binary
function decimalToBinary(num, precision = 20) {
    if (num === 0) return { binary: '', steps: [] };
    let binary = '';
    let steps = [];
    let count = 0;
    while (num > 0 && count < precision) {
        num *= 2;
        let digit = Math.floor(num);
        steps.push(`${(num - digit).toFixed(4)} × 2 = ${num.toFixed(4)} (collect ${digit})`);
        binary += digit;
        num -= digit;
        count++;
    }
    return { binary, steps };
}

// Main conversion function
function convertDecimalToBinary() {
    const input = decimalInput.value.trim();
    
    if (input === '' || isNaN(input)) {
        alert('Please enter a valid decimal number');
        return;
    }
    
    const decimalNum = parseFloat(input);
    
    // Split into integer and decimal parts
    const parts = input.split('.');
    const integerPart = Math.floor(decimalNum);
    const decimalPart = decimalNum - integerPart;
    
    // Convert integer part
    const intResult = integerToBinary(integerPart);
    const intBinary = intResult.binary;
    
    // Convert decimal part
    const decResult = decimalToBinary(decimalPart);
    const decBinary = decResult.binary;
    
    // Combine results
    let fullBinary = intBinary;
    if (decimalPart > 0) {
        fullBinary += '.' + decBinary;
    }
    
    // Format output
    binaryDisplay.textContent = fullBinary;
    resultContainer.classList.remove('hidden');
}

// Event listeners
convertBtn.addEventListener('click', convertDecimalToBinary);
decimalInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        convertDecimalToBinary();
    }
});
