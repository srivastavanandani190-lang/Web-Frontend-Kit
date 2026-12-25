import React, { useState } from 'react'

const App = () => {
  // const [num,setnum]=useState(10);
  // const [user,setuser]=useState("Nandani");
   const [num,setnum]=useState(0);
  
  // function Change(){
  //   setnum(num+1);
  //   setuser("Honey");
  // }
  function increase(){
    setnum(num+1);
  }
  function decrease(){
    setnum(num-1);
  }
  function reset(){
    setnum(0);
  }
  return (
    <div>
        {/* <h2>The Value is {num} and the User is {user}</h2>
        <button onClick={Change}>Click me</button> */}
        <h2>The Value is {num}</h2>
        <button onClick={increase}>Increase</button>
        <button onClick={decrease}>Decrease</button>
        <button onClick={reset}>Reset</button>
    </div>
  )
}

export default App
