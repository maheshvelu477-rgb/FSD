import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'


const handleKey = (name)=>{
  const message =`Have a Nice day! ${name}`
  alert(message);
}
function App() { 
  return (
     <div>
      <button onClick={ ()=> handleKey("Umamaheswari S")}>Click me</button>
     </div>
  )
}

export default App
