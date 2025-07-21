import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  const handleKeypress=(event)=>{
    
    switch (event.key){
      case "ArrowUp":
             document.body.style.backgroundColor="lightgreen";
             break;
      case "ArrowDown":
             document.body.style.backgroundColor="lightpink";
             break;
      case "Backspace":
             document.body.style.backgroundColor="orange";
             break;
      case "Escape":
             document.body.style.backgroundColor="red";
             break;                     
      default:
           document.body.style.backgroundColor="black"  
           break;    
    }    
   }
  
  return(
    <div>
      <h1>Press keys to change the backgroundcolor</h1>
      <input type='text' placeholder='enter a key' onKeyDown={handleKeypress}/>
     </div>
  )
}
export default App;