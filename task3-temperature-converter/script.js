const form = document.getElementById("form");
const input = document.getElementById("value");
const unit = document.getElementById("unit");
const error = document.getElementById("error");
const result = document.getElementById("result");

const ABSOLUTE_ZERO = { C: -273.15, F: -459.67, K: 0 };
const SYMBOL = { C: "°C", F: "°F", K: "K" };
const NUMBER = /^[+-]?(\d+(\.\d*)?|\.\d+)$/;

// Returns an error message, or "" if the input is valid
function validate(text) {
  if (text === "") return "Please enter a temperature.";
  if (!NUMBER.test(text) || !Number.isFinite(Number(text))) return "Please enter numbers only, e.g. -40 or 36.6.";
  if (Number(text) < ABSOLUTE_ZERO[unit.value]) {
    return `That is below absolute zero (${ABSOLUTE_ZERO[unit.value]} ${SYMBOL[unit.value]}).`;
  }
  return "";
}

function showError(message) {
  error.textContent = message;
  input.classList.toggle("invalid", message !== "");
}

function convert(value, from) {
  let c = value;
  if (from === "F") c = (value - 32) * 5 / 9;
  if (from === "K") c = value - 273.15;
  return { C: c, F: c * 9 / 5 + 32, K: c + 273.15 };
}

// Real-time validation while typing
function check() {
  const text = input.value.trim();
  result.innerHTML = "";
  // Do not complain while the user has only typed a sign or a dot
  showError(["", "-", "+", ".", "-."].includes(text) ? "" : validate(text));
}

input.addEventListener("input", check);
unit.addEventListener("change", check);

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  const message = validate(text);
  showError(message);
  result.innerHTML = "";
  if (message) return;

  const values = convert(Number(text), unit.value);
  for (const key of ["C", "F", "K"]) {
    const item = document.createElement("li");
    item.textContent = `${Number(values[key].toFixed(2))} ${SYMBOL[key]}`;
    result.appendChild(item);
  }
});
