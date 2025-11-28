import React, { useState } from 'react';
export default function Counter(){
  const [count, setCount] = useState(0);
  return (
    <div className="card">
      <h3>Counter</h3>
      <p>Count: {count}</p>
      <button onClick={()=>setCount(c=>c+1)}>+</button>
      <button onClick={()=>setCount(c=>c-1)}>-</button>
      <button onClick={()=>setCount(0)}>Reset</button>
    </div>
  );
}
