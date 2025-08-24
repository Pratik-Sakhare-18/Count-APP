import React from 'react'
import "./App.css"
const App = () => {

  const [count, setCount] = React.useState(0);

  const Increment = () => {
    setCount(count + 1);
  };

  const Decrement = () => {
    setCount(count - 1);
  };


  const Reset = () => {
    setCount(0);
  };


  return (
    <div>
      <h1>Counter App</h1>
      <p>Count: {count}</p>
      <button onClick={Increment}>Increment +</button>
      <button onClick={Decrement}>Decrement -</button>
      <button onClick={Reset}>Reset </button>
    </div>
  )
}

export default App
