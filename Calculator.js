const display = document.getElementById("display");

function appendDisplay(input) {
  display.value = display.value + input;
}

function clearDisplay() {
  display.value = "";
}

function Calculate() {
  display.value = eval(display.value);
}
