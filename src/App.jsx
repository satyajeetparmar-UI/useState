
import { useState } from 'react'
// import './App.css'  

function App() {
  
  const [num, setNum] = useState(0)

  function increaseNum() {
    setNum(num+1);
  }

  function decreaseNum() {
    if (num > 0) {
      setNum(num-1)
    }
  }

  function jumpNum() {
    setNum(num+5);
  }

  return (
    <>
      <h1>{num}</h1>
      <button onClick={increaseNum}>Increase</button>
      <button onClick={decreaseNum}>Decrease</button>
      <button onClick={jumpNum}>Jump to 5</button>
    </>
  )
}

export default App
