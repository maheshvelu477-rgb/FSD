import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

const numbers =[1,2,3,4,5]
function App() {
  return (
       <ul>{numbers.map((i)=>(
        <li>{i}</li>
       ))};
       </ul>
  );
}

export default App
