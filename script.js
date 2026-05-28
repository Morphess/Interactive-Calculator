const display = document.getElementById("display");

function val(value) {
    const currentValue = display.value;

    if (currentValue === "Error" || currentValue === "Ділення на нуль") {
        display.value = "";
    }

    const lastChar = display.value.slice(-1);
    const operators = ["+", "-", "*", "/"];

    if (operators.includes(value) && operators.includes(lastChar)) {
        display.value = display.value.slice(0, -1) + value;
        return;
    }

    if (value === "." && lastChar === ".") {
        return;
    }

    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function backspace() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        let expression = display.value;

        if (expression.trim() === "") {
            return;
        }

        if (!Valid(expression)) {
            display.value = "Error";
            return;
        }

        if (DillenyaToZero(expression)) {
            display.value = "Ділення на нуль";
            return;
        }

        let result = Function('"use strict"; return (' + expression + ')')();

        if (!isFinite(result)) {
            display.value = "Error";
            return;
        }

        display.value = Number.isInteger(result) ? result : result.toFixed(4);
    } catch (error) {
        display.value = "Error";
    }
}

function Valid(expression) {
    const allowedSymbols = /^[0-9+\-*/.() ]+$/;
    return allowedSymbols.test(expression);
}

function DillenyaToZero(expression) {
    const DillenyaToZeroPattern = /\/\s*0(\.0+)?(?![0-9])/;
    return DillenyaToZeroPattern.test(expression);
}
