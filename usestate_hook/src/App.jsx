import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [val, setVal] = useState(''); // state to store user input
  const [val1, setVal1] = useState('');

  return (
     <div style={{textAlign:"center",marginTop:"20px"}}>
      <input type='text' 
      value={val}  // the value is linked to the state
      onChange={(e)=> setVal(e.target.value)}// update state directly
      placeholder='type something'
      />
      <br></br>
       <input type='text' 
      value={val1}  // the value is linked to the state
      onChange={(e)=> setVal1(e.target.value)}// update state directly
      placeholder='type something'
      />
      <p>My name is: {val}</p>
      <p>I am Teaching: {val1}</p>
      
      </div>
  )
}

export default App
