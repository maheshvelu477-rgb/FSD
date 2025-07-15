import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

const numbers =[
  {id:1,mark: 20},
  {id:2,mark: 50},
  {id:3,mark: 30},
  {id:4,mark: 23},
  {id:5,mark: 15},
  {id:6,mark: 60}
]
function App() {
  const st= numbers.filter((i)=>i.mark > 40);// we can use this filter function for "Comparision","Even or Odd"
  return (
       <div>
        <h2> Students with Marks Greater than 40</h2>
        <ul>
        {st.map((i)=>(
          <li key={i.id}>Marks:{i.mark}</li>
        ))}
       </ul>
       </div>
        
  );
}
export default App;
