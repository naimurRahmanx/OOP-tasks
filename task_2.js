function celsiusToFahrenheit(c) {
  return (c * 9 / 5) + 32;
}

function fahrenheitToCelsius(f) {
  return (f - 32) * 5 / 9;
}

function kilometresToMiles(km) {
  return km * 0.621371;
}

function milesToKilometres(miles) {
  return miles / 0.621371;
}


const c = 25;
const f = celsiusToFahrenheit(c);
console.log(`${c}°C = ${f.toFixed(2)}°F`);

const km = 10;
const miles = kilometresToMiles(km);
console.log(`${km} km = ${miles.toFixed(2)} miles`);
