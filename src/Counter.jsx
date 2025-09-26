import React, { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState("");

  const increase = () => {
    if (count < 10) {
      setCount(count + 1);
      setMessage("");
    } else {
      setMessage("Çox qalxma, dolan ginən sadə");
    }
  };

  const decrease = () => {
    if (count > 0) {
      setCount(count - 1);
      setMessage("");
    } else {
      setMessage("Sadə!");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Counter App</h1>
      <h2>{count}</h2>
      <button onClick={increase}>+1</button>
      <button onClick={decrease} style={{ marginLeft: "10px" }}>
        -1
      </button>
      {message && <p style={{ color: "red" }}>{message}</p>}
    </div>
  );
}

export default Counter;
