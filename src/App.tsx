import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import "./styles/App.css";

const App: React.FC = () => {
  const [input, setInput] = useState<string>("");
  const [history, setHistory] = useState<string[]>([]);
  const [error, setError] = useState<boolean>(false);
  const navigate = useNavigate();

  const handleClick = (value: string) => {
    if (error && value !== "C") {
      return;
    }

    if (value === "C") {
      setInput("");
      setError(false);
    } else if (value === "=") {
      try {
        if (input.includes("/0")) {
          throw new Error("Division by zero");
        }

        const expression = input.replace(/x/g, "*");

        const isValid = /^[\d+\-*/().\s]*$/.test(expression);
        if (!isValid) {
          throw new Error("Invalid expression");
        }

        const result = eval(expression);
        setHistory((prev) => [...prev, result.toString()]);
        setInput(result.toString());
      } catch (err) {
        setInput("Err");
        setError(true);
      }
    } else if (value === "DEL") {
      setInput(input.slice(0, -1));
    } else if (value === "?") {
      navigate("/support");
    } else {
      setInput(input + value);
    }
  };

  return (
    <div className="calculator">
      <div className="history">
        {history.map((entry, index) => (
          <p key={index}>{entry}</p>
        ))}
      </div>

      <div className="display">{input || "0"}</div>

      <div className="buttons">
        {["C", "DEL", "?", "/"].map((btn) => (
          <button
            onClick={() => handleClick(btn)}
            key={btn}
            disabled={error && btn !== "C"}
          >
            {btn}
          </button>
        ))}

        {["7", "8", "9", "x"].map((btn) => (
          <button
            onClick={() => handleClick(btn)}
            key={btn}
            disabled={error && btn !== "C"}
          >
            {btn}
          </button>
        ))}

        {["4", "5", "6", "-"].map((btn) => (
          <button
            onClick={() => handleClick(btn)}
            key={btn}
            disabled={error && btn !== "C"}
          >
            {btn}
          </button>
        ))}

        {["1", "2", "3", "+"].map((btn) => (
          <button
            onClick={() => handleClick(btn)}
            key={btn}
            disabled={error && btn !== "C"}
          >
            {btn}
          </button>
        ))}

        <button
          className="double oval"
          onClick={() => handleClick("0")}
          disabled={error}
        >
          0
        </button>

        <button
          className="double oval"
          onClick={() => handleClick("=")}
          disabled={error}
        >
          =
        </button>
      </div>
    </div>
  );
};

export default App;
