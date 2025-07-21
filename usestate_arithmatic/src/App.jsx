import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [val1, setVal1] = useState('');
  const [val2, setVal2] = useState('');
  const getMultipliedValue=()=>{
    const num1 =parseFloat(val1);
    const num2 =parseFloat(val2);
    if(isNaN (num1) || isNaN(num2)){
       return "Please enter valid number" }
       else {
        return num1 * num2;
       }
       }
  return (
      <div>
        <h1>Multiply two inputs</h1>
        <input type="text" value={val1} onChange={(e) =>setVal1(e.target.value)} placeholder='Enter first number'/>
        <input type="text" value={val2} onChange={(e) =>setVal2(e.target.value)} placeholder='Enter first number'/>
        <p>Result :{getMultipliedValue()}</p>
      </div>
  )     
}
export default App
