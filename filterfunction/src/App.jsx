import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

const numbers =[
  {mark: 20},
  {mark: 50},
  {mark: 30},
  {mark: 23},
  {mark: 15},
  {mark: 60}
]
function App() {
  const st= numbers.filter((i)=>i.mark > 40);// we can use this filter function for "Comparision","Even or Odd"
  return (
       <ul>
        {st.map((i)=>(
          <li>{i.mark}</li>
        ))}
       </ul>
  );
}
export default App;
