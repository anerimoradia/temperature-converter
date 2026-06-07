const form = document.querySelector("#converter-form");
const temperatureInput = document.querySelector("#temperature");
const fromUnit = document.querySelector("#from-unit");
const toUnit = document.querySelector("#to-unit");
const convertButton = document.querySelector("#convert-btn");
const result = document.querySelector("#result");

function checkFormInputs() {
  const temperature = temperatureInput.value;
  const from = fromUnit.value;
  const to = toUnit.value;

  if (temperature !== "" && from !== "" && to !== "") {
    convertButton.disabled = false;
  } else {
    convertButton.disabled = true;
  }
}

function convertTemperature(temperature, from, to) {
  let celsius;

  if (from === "celsius") {
    celsius = temperature;
  } else if (from === "fahrenheit") {
    celsius = (temperature - 32) * 5 / 9;
  } else if (from === "kelvin") {
    celsius = temperature - 273.15;
  }

  if (to === "celsius") {
    return celsius;
  } else if (to === "fahrenheit") {
    return (celsius * 9 / 5) + 32;
  } else if (to === "kelvin") {
    return celsius + 273.15;
  }
}

function formatUnit(unit) {
  return unit.charAt(0).toUpperCase() + unit.slice(1);
}

temperatureInput.addEventListener("input", checkFormInputs);
fromUnit.addEventListener("change", checkFormInputs);
toUnit.addEventListener("change", checkFormInputs);

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const temperature = Number(temperatureInput.value);
  const from = fromUnit.value;
  const to = toUnit.value;

  if (from === to) {
    result.textContent = "Please select different units.";
    return;
  }

  const convertedTemperature = convertTemperature(temperature, from, to);

  result.textContent =
    `${temperature} ${formatUnit(from)} is ${convertedTemperature.toFixed(2)} ${formatUnit(to)}`;
});