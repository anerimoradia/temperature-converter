const form = document.querySelector('#converter-form');
const temperatureInput = document.querySelector('#temperature');
const fromUnit = document.querySelector("#from-unit");
const toUnit = document.querySelector("#to-unit");
const convertButton = document.querySelector('#convert-btn');
const result = document.querySelector('#result');
const fromLabel = from.charAt(0).toUpperCase() + from.slice(1);
const toLabel = to.charAt(0).toUpperCase() + to.slice(1);

function checkFormInputs() {
    if(from === to){
        result.textContent = "Please select different units.";
        convertButton.disabled = true;
        return;
    }
    
    if(
        temperatureInput.value !== "" &&
        fromUnit.value !== "" &&
        toUnit.value !== ""
    ) {
        convertButton.disabled = false;
    } else {
        convertButton.disabled = true;
    }
}

function convertTemperature(temperature, from, to) {
    let celcius;

    if(from === "celsius") {
        celcius = temperature;
    } else if(from === "fahrenheit") {
        celcius = (temperature - 32) * 5 / 9;
    } else if(from === "kelvin") {
        celcius = temperature - 273.15;
    }

    if(to === "celsius") {
        return celcius;
    } else if(to === "fahrenheit") {
        return (celcius * 9 / 5) + 32;
    } else if(to === "kelvin") {
        return celcius + 273.15;
    }
}

temperatureInput.addEventListener("input", checkFormInputs);
fromUnit.addEventListener("change", checkFormInputs);
toUnit.addEventListener("change", checkFormInputs);

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const temperature = Number(temperatureInput.value);
    const from = fromUnit.value;
    const to = toUnit.value;

    const convertedTemperature = convertTemperature(temperature, from, to);

    result.textContent = 
        `${temperature} ${fromLabel} is ${convertedTemperature.toFixed(2)} ${toLabel}`;
});