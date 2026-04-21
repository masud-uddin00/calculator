  let display = document.getElementById("display");

    function append(value) {
        if (value === "+/-") {
            display.value = display.value ? -display.value : "";
        } else {
            display.value += value;
        }
    }

    function clearDisplay() {
        display.value = "";
    }

    function deleteLast() {
        display.value = display.value.slice(0, -1);
    }

    function calculate() {
        try {
            display.value = eval(display.value);
        } catch {
            display.value = "Error";
        }
    }