import React, { useState } from "react";
import "./App.css";

function App() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBmi] = useState(null);

  const calculateBMI = () => {
    if (!weight || !height) return;

    const heightInMeter = height / 100;
    const bmiValue = weight / (heightInMeter * heightInMeter);

    setBmi(bmiValue.toFixed(2));
  };

  return (
    <div className="bmi-container">
      <h2>BMI Calculator</h2>

      <input
        type="number"
        placeholder="Weight (kg)"
        value={weight}
        onChange={(e) => setWeight(e.target.value)}
      />

      <input
        type="number"
        placeholder="Height (cm)"
        value={height}
        onChange={(e) => setHeight(e.target.value)}
      />

      <button onClick={calculateBMI}>Calculate BMI</button>

      {bmi && <div className="result">Your BMI: {bmi}</div>}
    </div>
  );
}

export default App;
