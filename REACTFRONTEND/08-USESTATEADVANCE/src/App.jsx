import React,{useState} from 'react'

const App = () => {
  // const [num, setNum] = useState({username: "John", age: 30})

  // const handleChange = () => {
  //   const newNum={...num};
  //   newNum.age=21;
  //   newNum.username="Honey";
  //   setNum(newNum);
  // }

  const [numb,setNumb]=useState([10,20,30])

  function addele(){
    const newn=[...numb]
    newn.push(40)
    setNumb(newn)
  }

  return (
    <div>
      {/* <h2>{num.username} is {num.age} years old</h2>
      <button onClick={handleChange}>Change</button> */}
      
      <h1>{numb}</h1>
      <button onClick={addele}>click me</button>
    </div>
  )
}

export default App
