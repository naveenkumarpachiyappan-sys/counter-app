
import { useState } from "react";
import "./App.css";

// Feature 1: Counter Component
function Counter() {

  const [count, setCount] = useState(0);

  function increment() {
    setCount(count + 1);
  }

  function decrement() {
    if (count > 0) {
      setCount(count - 1);
    }
  }

  function reset() {
    setCount(0);
  }

  return (
    <div className="card">

      <h2>Counter</h2>

      <h1>{count}</h1>

      <button className="increment-btn" onClick={increment}>
        Increment
      </button>

      <button className="decrement-btn" onClick={decrement}>
        Decrement
      </button>

      <button className="reset-btn" onClick={reset}>
        Reset
      </button>

      {count === 0 && (
        <p>Minimum limit reached</p>
      )}

    </div>
  );
}

// Feature 2: Random Number Generator Component
function RandomNumber() {

  const [number, setNumber] = useState(null);

  function generateNumber() {
    const random = Math.floor(Math.random() * 100) + 1;

    setNumber(random);
  }

  return (
    <div className="card">

      <h2>Random Number Generator</h2>

      <h1 className="random-display">
        {number === null ? "No number generated yet" : number}
      </h1>

      <button onClick={generateNumber}>
        Generate Random Number
      </button>

    </div>
  );
}

// Main App Component
function App() {

  return (
    <div className="container">

      <h1>Counter and Random Number Generator</h1>

      <div className="sections">

        <Counter />

        <RandomNumber />

      </div>

    </div>
  );
}

export default App;