
const calctype = document.querySelector("#calc-type"); 
const cuantInput = document.querySelector("#amount");
const percInput = document.querySelector("#percentage");
const resultDisplay = document.querySelector("#result");
const calcBtn = document.querySelector("#calcBtn");

function calc() {
    let calcTypeSelected = calctype.value;
    let amount = parseFloat(cuantInput.value);
    let percentage = parseFloat(percInput.value);
    let result;

    if (isNaN(amount) || isNaN(percentage)) {
        resultDisplay.textContent = "Ingresa valores válidos";
        return;
    }
// calcula segun el option seleccionado y lo pone a display
    if (calcTypeSelected === "percentage") {
        result = Math.floor((amount * percentage) / 100);
    } else if (calcTypeSelected === "discount") {
        result = Math.floor(amount - (amount * percentage) / 100);
    } else if (calcTypeSelected === "increase") {
        result = Math.floor(amount + (amount * percentage) / 100);
    }

    resultDisplay.textContent = result;
}

calcBtn.addEventListener("click", () => {
    calc();
    percInput.value = "";
    cuantInput.value = "";
});
