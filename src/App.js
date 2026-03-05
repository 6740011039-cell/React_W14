import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  const increase = () => {
    setCount((prevCount) => prevCount + 1);
  };

  const decrease = () => {
    setCount((prevCount) => (prevCount > 0 ? prevCount - 1 : 0));
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Counter</h1>

      <button onClick={decrease}>-</button>

      <span style={{ margin: "0 20px", fontSize: "24px" }}>
        {count}
      </span>

      <button onClick={increase}>+</button>
    </div>
  );
}

export default Counter;