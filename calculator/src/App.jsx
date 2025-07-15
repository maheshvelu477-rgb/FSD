import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
  

function App() {
  const [val1, setVal1]=useState('');
  const [val2, setVal2]=useState('');
  const [result,setResult]=useState(null);
  const [focusedInput,setFocusedInput]=useState(null)
 // Add function
  const getAdd=()=>{
    const num1=parseFloat(val1);
    const num2=parseFloat(val2);
    if (isNaN(num1) || isNaN(num2)){
      setResult ("");
    }
      else {
       setResult (num1+num2);
      }
    }
    //Subtraction function
    const getSub=()=>{
    const num1=parseFloat(val1);
    const num2=parseFloat(val2);
    if (isNaN(num1) || isNaN(num2)){
      setResult ("");
    }
      else {
       setResult (num1-num2);
      }
    }
    //Multiple function
    const getMultiply=()=>{
    const num1=parseFloat(val1);
    const num2=parseFloat(val2);
    if (isNaN(num1) || isNaN(num2)){
      setResult ("");
    }
      else {
       setResult (num1*num2);
      }
    } 
    //Division Function
    const getDvision=()=>{
    const num1=parseFloat(val1);
    const num2=parseFloat(val2);
    if (isNaN(num1) || isNaN(num2)){
      setResult ("");
    }
      else if ( num2===0){
       setResult ("∞")
      }
      else {
        setResult (num1/num2);
      }
    }
  // Clear a value  
  const handleClick = (num) => {
  if (focusedInput === 'val1') {
    setVal1(val1 + num);
  } else if (focusedInput ==='val2') {
    setVal2(val2 + num);
  }
};
 
const modulus=()=>{
  setResult (num1 % num2);
}

  return (
      <div>
       <input type='number' placeholder='enter a first number' value={val1} onFocus={()=>setFocusedInput('val1')} onChange={(e)=> setVal1(e.target.value)}/>
       <br></br>
       <input type='number' placeholder='enter a second number' value={val2} onFocus={()=>setFocusedInput('val2')} onChange={(e)=> setVal2(e.target.value)}/>
       <br></br>
       <p > Result  : {result}</p>
       {/* based on the inputbox(val1, val2) the number will display*/}
       <button onClick={() => {
          if (focusedInput === 'val1') {
               setVal1(val1.slice(0, -1));
          } 
          else if (focusedInput === 'val2') {
                setVal2(val2.slice(0, -1));
          }

        }}>←</button>
       <button onClick={getAdd} > + </button>
       <button onClick={getSub} > - </button>
       <button onClick={getMultiply} > * </button>
       <br></br>
        <button onClick={() => handleClick("1")}>1</button>
       <button onClick={() => handleClick("2")}>2</button>
       <button onClick={() => handleClick("3")}>3</button>
        <button onClick={getDvision} > / </button>

       <br></br>
       <button onClick={() => handleClick("4")}>4</button>
       <button onClick={() => handleClick("5")}>5</button>
       <button onClick={() => handleClick("6")}>6</button>
       <button onClick={modulus}>%</button>
       <br></br>
       <button onClick={() => handleClick("7")}>7</button>
       <button onClick={() => handleClick("8")}>8</button>
       <button onClick={() => handleClick("9")}>9</button>
       <button onClick={() => handleClick("0")}>0</button> 
      </div> 
  )
}
export default App;