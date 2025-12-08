const darkModeBtn = document.querySelector("#darkModeBtn");
const root = document.documentElement;

const result = document.querySelector("#result");
const operationMemory = document.querySelector("#operationMemory");
const numberButtons = document.querySelectorAll(".number-btn");
const operatorButtons = document.querySelectorAll(".operator-btn");
const equalBtn = document.querySelector("#equalBtn");
const clearBtn = document.querySelector("#clearBtn");
const deleteBtn = document.querySelector("#deleteBtn");
let operator = "",
  num1 = null,
  num2 = null;

numberButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const value = btn.textContent;

    // Conditions for the point
    if (
      (value === "." && result.textContent.includes(".")) ||
      result.textContent.length > 20
    )
      return;

    if (value === "." && result.textContent === "") {
      result.textContent = "0.";
      if (num2 === null) {
        num1 = "0.";
      } else num2 = "0.";
      return;
    }

    // Condition for the assignment of num1 or num2
    if (operator === "") {
      num1 = num1 === null ? value : num1 + value;
      result.textContent = num1;
    } else {
      num2 = num2 === null ? value : num2 + value;
      result.textContent = num2;
    }
  });
});

operatorButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (result.textContent === "") return;

    const newOperator = btn.dataset.value;

    if (num2 !== null) {
      const resultValue = operate(num1, num2, operator);

      num1 = resultValue;
      num2 = null;
      result.textContent = resultValue;
    }
    operator = newOperator;

    operationMemory.textContent = result.textContent + " " + operator;
  });
});

clearBtn.addEventListener("click", () => {
  result.textContent = "";
  operationMemory.textContent = "";
  (num1 = null), (num2 = null), (operator = "");
});

deleteBtn.addEventListener("click", () => {
  if (result.textContent === "") return;

  result.textContent = result.textContent.slice(0, -1);
  if (num2 === null) {
    num1 = result.textContent;
  } else num2 = result.textContent;
});

equalBtn.addEventListener("click", () => {
  if (num2 === null) return;
  const resultValue = operate(num1, num2, operator);
  operationMemory.textContent = num1 + " " + operator + num2;
  result.textContent = resultValue;

  num1 = resultValue;
  num2 = null;
  operator = "";
});

// Keyboard settings
document.addEventListener("keydown", (e) => {
  const key = e.key;

  if ((key >= "0" && key <= "9") || key === ".") {
    const btn = document.querySelector(`.number-btn[data-value="${key}"]`);
    if (btn) btn.click();
  }

  if (["+", "-", "*", "/"].includes(key)) {
    const btn = document.querySelector(`.operator-btn[data-value="${key}"]`);
    if (btn) btn.click();
  }

  if (key === "Enter" || key === "=") equalBtn.click();

  if (key === "Backspace" || key === "Delete") deleteBtn.click();

  if (key.toLowerCase() === "c" || key === "Escape") clearBtn.click();
});

function operate(num1, num2, operator) {
  num1 = parseFloat(num1);
  num2 = parseFloat(num2);
  switch (operator) {
    case "+":
      return num1 + num2;
    case "-":
      return num1 - num2;
    case "*":
      return num1 * num2;
    case "/":
      if (num1 === 0 || num2 === 0) {
        alert("Impossible: Dvision by 0");
        (operator = ""), (num1 = null), (num2 = null);
        return num1, num2, operator;
      }
      return num2 === 0 ? null : num1 / num2;
    default:
      return "Erreur opérateur";
  }
}

// Theme switcher
darkModeBtn.addEventListener("click", () => {
  const currentTheme = root.getAttribute("data-theme");

  if (currentTheme === "dark") {
    root.setAttribute("data-theme", "light");
  } else {
    root.setAttribute("data-theme", "dark");
  }
});
