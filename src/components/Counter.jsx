// src/components/Counter.jsx
import React, { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ textAlign: 'center', marginTop: '30px' }}>
      <h2>Counter: {count}</h2>
      <button onClick={() => setCount(count + 5)}>Increase</button>
      <button onClick={() => setCount(count - 5)} style={{ marginLeft: '10px' }}>Decrease</button>
    </div>
  );
}

export default Counter;
