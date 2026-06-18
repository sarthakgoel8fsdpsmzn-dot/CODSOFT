/**
 * Core Engineering Script for Grid Calculator
 * Handles arithmetic evaluations and error catching loops cleanly.
 */

// Global state variable holding screen data buffer
let currentInput = "";

// Targets main layout display element
const screen = document.getElementById("calc-screen");

// Appends numbers to screen buffer
function appendNumber(num) {
    // Edge case layout prevention: Prevent multiple decimal points
    if (num === '.' && currentInput.includes('.')) return;
    
    currentInput += num;
    updateDisplay();
}

// Appends operator token blocks securely
function appendOperator(operator) {
    if (currentInput === "") return; // Disable starting operations blindly
    
    // Check if last character is already an operator block; if so, replace it
    const lastChar = currentInput.slice(-1);
    if (["+", "-", "*", "/", "%"].includes(lastChar)) {
        currentInput = currentInput.slice(0, -1);
    }
    
    currentInput += operator;
    updateDisplay();
}

// Clear all data registers completely
function clearScreen() {
    currentInput = "";
    screen.value = "0";
}

// Drops last character block entered (Backspaces)
function deleteLast() {
    currentInput = currentInput.slice(0, -1);
    if (currentInput === "") {
        screen.value = "0";
    } else {
        updateDisplay();
    }
}

// Safely evaluates math expressions using standard string loops
function calculateResult() {
    if (currentInput === "") return;
    
    try {
        // Evaluate expression cleanly and assign results back to storage variable
        let finalOutput = Function('"use strict";return (' + currentInput + ')')();
        
        // Formatting huge floating point issues elegantly
        if (finalOutput % 1 !== 0) {
            finalOutput = parseFloat(finalOutput.toFixed(4));
        }
        
        currentInput = finalOutput.toString();
        screen.value = currentInput;
    } catch (error) {
        // Catches syntax or evaluation overflows nicely
        screen.value = "Error";
        currentInput = "";
    }
}

// Standard View Controller update function
function updateDisplay() {
    screen.value = currentInput;
}