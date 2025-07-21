import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useEffect } from 'react'

const colors=["Red","Blue", "Green","Hotpink", "Orange", "Tomato"]

function App() {
  const [index, setIndex] = useState(0)
  
  useEffect(()=>{
    document.body.style.backgroundColor=colors[index]
   }, [index]);
 
    // Function to handle button click
  const handleNextColor = () => {
    if (index === colors.length - 1) {
      setIndex(0); // Go back to first color
    } else {
      setIndex(index + 1); // Go to next color
    }
  };
  return (
    <div style={{textAlign:"center", margin:"500px"}}>
       <h1>Click to Change Background Color</h1>
       <button onClick={handleNextColor}>Click me</button>
    </div>
  )
  
}
export default App;
