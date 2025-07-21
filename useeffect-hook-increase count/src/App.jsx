import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)


// useEffect runs every time 'count' changes
  useEffect(()=>{
    console.log(`Count Updates :`, count);
  }, [count])

  return (
     <div>
      <h1>Count :{count}</h1>
      <button onClick={()=>setCount(count +1)}>Count Increase</button>
     </div>
  )
}
export default App;