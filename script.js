const result = document.querySelector("#result");
const operationMemory = document.querySelector("#operationMemory");
const numberButtons = document.querySelectorAll(".number-btn");
const operatorButtons = document.querySelectorAll(".operator-btn");
const clearBtn = document.querySelector("#clearBtn");
const deleteBtn = document.querySelector("#deleteBtn");
let operator = "",
  num1 = 0,
  num2 = 0;

numberButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const value = btn.textContent;
    if (
      (value === "." && result.textContent.includes(".")) ||
      result.textContent.length > 20
    )
      return;

    if (value === "." && result.textContent === "") {
      result.textContent = "0.";
      return;
    }
    result.textContent += value;
  });
});

operatorButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (!result.textContent) return;

    operator = btn.dataset.value;
    operationMemory.textContent = result.textContent + " " + operator;
  });
});

clearBtn.addEventListener("click", () => {
  result.textContent = "";
  operationMemory.textContent = "";
});

deleteBtn.addEventListener("click", () => {
  result.textContent = result.textContent.slice(0, -1);
});

function add(num1, num2) {
  return num1 + num2;
}

function subtract(num1, num2) {
  return num1 - num2;
}

function multiply(num1, num2) {
  return num1 * num2;
}

function divide(num1, num2) {
  if (num2 === 0) return "Impossible (division par zéro)";
  return num1 / num2;
}

function operate() {
  let result = 0;

  switch (operator) {
    case "+":
      result = add(num1, num2);
      break;
    case "-":
      result = subtract(num1, num2);
      break;
    case "*":
      result = multiply(num1, num2);
      break;
    case "/":
      result = divide(num1, num2);
      break;
    default:
      result = "Opérateur invalide";
  }
  console.log(result);
  return result;
}

operate();
