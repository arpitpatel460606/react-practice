// Q6. Temperature converter (lifting state up)   [MEDIUM | APPLY]
// Topics: Components, Props (including functions as props), State, Controlled input
//
// In this question THREE components share ONE piece of state.
// The state lives in the parent. The children only get props.
//
// TASK:
// 1. In TemperatureConverter (the parent), make a state variable called celsius
//    that starts as "" (empty string).
// 2. Complete CelsiusInput. It receives 2 props: value and onCelsiusChange.
//      a) Show a <label> with text "Celsius:" and an <input type="number">.
//      b) The input is controlled: value={props.value}
//      c) When the user types, call props.onCelsiusChange(event.target.value)
// 3. Complete FahrenheitDisplay. It receives 1 prop: celsius.
//      a) If celsius is "", show a <p>:   Enter a temperature
//      b) Otherwise calculate  fahrenheit = Number(celsius) * 9 / 5 + 32
//         and show a <p>:   <celsius>°C is <fahrenheit>°F
// 4. Complete WaterStatus. It receives 1 prop: celsius.
//      a) If celsius is "", show nothing (return null).
//      b) 100 or more : "Water would boil"
//         0 or less   : "Water would freeze"
//         otherwise   : "Water is liquid"
// 5. In the parent, render all three children and pass the correct props.
//
// RULE: CelsiusInput, FahrenheitDisplay and WaterStatus must NOT use useState.
//
// EXPECTED BEHAVIOUR:
//   Empty input : "Enter a temperature"
//   Type 100    : "100°C is 212°F" and "Water would boil"
//   Type -5     : "-5°C is 23°F" and "Water would freeze"

import { useState } from "react";

function CelsiusInput(props) {
  // TODO: label + controlled input that calls props.onCelsiusChange
  return <p>Not done yet</p>;
}

function FahrenheitDisplay(props) {
  // TODO: "Enter a temperature" OR the converted value
  return <p>Not done yet</p>;
}

function WaterStatus(props) {
  // TODO: nothing, boil, freeze or liquid
  return <p>Not done yet</p>;
}

function TemperatureConverter() {
  // TODO: create the celsius state here

  return (
    <div>
      {/* TODO: render the 3 child components with the right props */}
      <CelsiusInput />
      <FahrenheitDisplay />
      <WaterStatus />
    </div>
  );
}

export default TemperatureConverter;
