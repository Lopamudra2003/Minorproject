
const display = document.getElementById("display");

function press(num) {
    display.value += num;
}

function clearDisplay() {
    display.value = "";
}

function delChar() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        display.value = eval(display.value);
    } catch {
        display.value = "Error";
    }
}