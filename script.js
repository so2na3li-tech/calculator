const display = document.getElementById("display");
const buttons = document.querySelector(".buttons");
const message = document.getElementById("message");

let expression = "";
let justCalculated = false;

function updateDisplay() {
    display.value = expression || "0";
}

function showMessage(text) {
    message.textContent = text;
    message.classList.add("show");

    setTimeout(() => {
        message.classList.remove("show");
    }, 1800);
}

function appendValue(value) {

    if (justCalculated) {
        if ("0123456789.".includes(value)) {
            expression = "";
        }
        justCalculated = false;
    }

    if (expression.length >= 25) return;

    const last = expression.slice(-1);

    if ("+-*/%".includes(value)) {
        if (!expression) return;

        if ("+-*/%".includes(last)) {
            expression = expression.slice(0, -1);
        }
    }

    if (value === ".") {
        const currentNumber = expression.split(/[+\-*/%]/).pop();

        if (currentNumber.includes(".")) return;
    }

    expression += value;
    updateDisplay();
}

function clearCalculator() {
    expression = "";
    justCalculated = false;
    updateDisplay();
    showMessage("Fresh start! 🌸");
}

function deleteLast() {
    expression = expression.slice(0, -1);
    justCalculated = false;
    updateDisplay();
}

function calculate() {

    if (!expression) return;

    try {
        if (!/^[0-9+\-*/%.]+$/.test(expression)) {
            throw new Error("Invalid");
        }

        if (/[+\-*/%.]$/.test(expression)) {
            throw new Error("Invalid");
        }

        const result = Function(
            '"use strict"; return (' + expression + ')'
        )();

        if (!Number.isFinite(result)) {
            throw new Error("Invalid");
        }

        expression = Number(result.toFixed(10)).toString();

        updateDisplay();

        justCalculated = true;

        showMessage("You did it! Kawaii! ♡");

    } catch {
        expression = "";
        updateDisplay();
        display.value = "Error";
        showMessage("Oops! Try again 🌷");
    }
}

/* Button clicks */

buttons.addEventListener("click", function(event) {

    const button = event.target.closest("button");

    if (!button) return;

    if (button.dataset.action === "clear") {
        clearCalculator();
    }

    else if (button.dataset.action === "delete") {
        deleteLast();
    }

    else if (button.dataset.action === "calculate") {
        calculate();
    }

    else if (button.dataset.value !== undefined) {
        appendValue(button.dataset.value);
    }

});

/* Keyboard support */

document.addEventListener("keydown", function(event) {

    if (/^[0-9.+\-*/%]$/.test(event.key)) {
        appendValue(event.key);
    }

    else if (event.key === "Enter") {
        calculate();
    }

    else if (event.key === "Backspace") {
        deleteLast();
    }

    else if (event.key === "Escape") {
        clearCalculator();
    }

});

updateDisplay();