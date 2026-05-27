import React, { useState } from "react";

const UseState = () => {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("Mandip");

  return (
    <div>
      <div>{count}</div>
      <div> {name}</div>
      {count < 10 && (
        <button
          onClick={() => {
            setCount(count + 1);
          }}
        >
          Click to add
        </button>
      )}
      <button
        onClick={() => {
          setCount(count - 1);
        }}
      >
        Click to subtract
      </button>

      <button
        onClick={() => {
          setName("RajeshHamal");
        }}
      ></button>
    </div>
  );
};

export default UseState;
