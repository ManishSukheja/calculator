import logo from './logo.svg';
import './App.css';

import React, { useState } from "react";
import "./App.css";

export default function App() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");

  // Function to handle button clicks
  const handleClick = (value) => {
    setInput((prev) => prev + value);
  };

  // Function to clear everything
  const handleClear = () => {
    setInput("");
    setResult("");
  };

  // Function to evaluate expression
  const handleCalculate = () => {
    if (input.trim() === "") {
      setResult("Error");
      return;
    }
    try {
      const output = eval(input); // BODMAS handled automatically by JS
      setResult(output.toString());
    } catch (err) {
      setResult("Error");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "30px" }}>
      <h1>React Calculator</h1>

      {/* Input field */}
      <input type="text" value={input} readOnly />

      {/* Result */}
      <div>{result}</div>

      {/* Buttons grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 60px)",
          gridGap: "10px",
          justifyContent: "center",
          marginTop: "20px",
        }}
      >
        <button onClick={() => handleClick("7")}>7</button>
        <button onClick={() => handleClick("8")}>8</button>
        <button onClick={() => handleClick("9")}>9</button>
        <button onClick={() => handleClick("+")}>+</button>

        <button onClick={() => handleClick("4")}>4</button>
        <button onClick={() => handleClick("5")}>5</button>
        <button onClick={() => handleClick("6")}>6</button>
        <button onClick={() => handleClick("-")}>-</button>

        <button onClick={() => handleClick("1")}>1</button>
        <button onClick={() => handleClick("2")}>2</button>
        <button onClick={() => handleClick("3")}>3</button>
        <button onClick={() => handleClick("*")}>*</button>

        <button onClick={handleClear}>C</button>
        <button onClick={() => handleClick("0")}>0</button>
        <button onClick={handleCalculate}>=</button>
        <button onClick={() => handleClick("/")}>/</button>
      </div>
    </div>
  );
}
