let input = document.getElementById("inputbox");
let buttons = document.querySelectorAll("button");

let expression = "";

// Allowed operators
const operators = ["+", "-", "*", "/", "%"];

// Add animation class
function animate(btn) {
    btn.classList.add("pressed");
    setTimeout(() => btn.classList.remove("pressed"), 150);
}

buttons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
        let value = e.target.innerText;

        // Add animation every press
        animate(e.target);

        // = (Calculate)
        if (value === "=") {
            try {
                // Convert % into a mathematical operation
                expression = expression.replace(/%/g, "/100");
                expression = eval(expression);
                input.value = expression;
            } catch {
                input.value = "Error";
                expression = "";
            }
            return;
        }

        // AC (Clear All)
        if (value === "AC") {
            expression = "";
            input.value = "";
            return;
        }

        // DEL (Delete Last)
        if (value === "DEL") {
            expression = expression.slice(0, -1);
            input.value = expression;
            return;
        }

        // Prevent showing AC, DEL, = on screen
        if (["AC", "DEL", "="].includes(value)) return;

        // Prevent double operators (like ++, **, +*, etc.)
        if (operators.includes(value)) {
            if (expression === "" || operators.includes(expression.slice(-1))) {
                return; // ignore operator if invalid position
            }
        }

        // Append value and update display
        expression += value;
        input.value = expression;
    });
});
