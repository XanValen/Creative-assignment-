

function gcd(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);

  while (b !== 0) {
    [a, b] = [b, a % b];
  }

  return a;
}

const form = document.querySelector("#gcd-form");
const firstNumberInput = document.querySelector("#first-number");
const secondNumberInput = document.querySelector("#second-number");
const answerOutput = document.querySelector("#answer");
const answerDetail = document.querySelector("#answer-detail");
const errorMessage = document.querySelector("#error-message");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  errorMessage.textContent = "";
  answerOutput.textContent = "\u2014";
  answerDetail.textContent = "The result will appear here.";

  if (!form.reportValidity()) {
    return;
  }

  const firstNumber = Number(firstNumberInput.value);
  const secondNumber = Number(secondNumberInput.value);

  if (!Number.isSafeInteger(firstNumber) || !Number.isSafeInteger(secondNumber)) {
    errorMessage.textContent = "Please enter whole numbers within the safe number range.";
    return;
  }

  if (firstNumber === 0 && secondNumber === 0) {
    errorMessage.textContent = "The greatest common divisor of 0 and 0 is undefined.";
    return;
  }

  const result = gcd(firstNumber, secondNumber);
  answerOutput.textContent = result;
  answerDetail.textContent = `The greatest common divisor of ${firstNumber} and ${secondNumber} is ${result}.`;
});


