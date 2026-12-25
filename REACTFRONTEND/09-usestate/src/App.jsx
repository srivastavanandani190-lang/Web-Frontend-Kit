import React , {useState} from 'react'

const App = () => {
//   const [user, setUser] = useState({username: "John", age: 30})

//  const handleChange = () => {
//   setUser(prevState => ({
//     ...prevState,
//     age: 21,
//     username: "Honey"
//   }))
//  }

const [count, setCount] = useState(0)

const btnClicked = () => {
  setCount(prevCount => prevCount + 1)
  setCount(prevCount => prevCount + 1)
  setCount(prevCount => prevCount + 1)

  //without prevCount, it will not work as expected because React batches state updates for performance reasons.
  //If you use the previous state value (prevCount), each update will correctly increment the count based on the latest state.
}

  return (
    <div>
      {/* <h2>{user.username} is {user.age} years old</h2>
      <button onClick={handleChange}>Change</button> */}
      <h1>{count}</h1>
      <button onClick={btnClicked}>Click me</button>
    </div>
  )
}

export default App
