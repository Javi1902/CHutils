const form = document.querySelector("#percentage-form");
const calctype = document.querySelector("#calc-type");
const cuantInput = document.querySelector("#amount");
const percInput = document.querySelector("#percentage");
const resultDisplay = document.querySelector("#result");

function calc() {
  const calcTypeSelected = calctype.value;
  const amount = parseFloat(cuantInput.value);
  const percentage = parseFloat(percInput.value);

  if (isNaN(amount) || isNaN(percentage)) {
    resultDisplay.textContent = "0";
    return;
  }

  let result;
  if (calcTypeSelected === "percentage") {
    result = (amount * percentage) / 100;
  } else if (calcTypeSelected === "discount") {
    result = amount - (amount * percentage) / 100;
  } else if (calcTypeSelected === "increase") {
    result = amount + (amount * percentage) / 100;
  }

  resultDisplay.textContent = Number(result.toFixed(4));
}

cuantInput.addEventListener("input", calc);
percInput.addEventListener("input", calc);
calctype.addEventListener("change", calc);

form.addEventListener("submit", (e) => {
  e.preventDefault();
  calc();
});
