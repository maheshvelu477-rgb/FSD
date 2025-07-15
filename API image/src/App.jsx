import { useState } from 'react'
import './App.css'
import { useEffect } from 'react';

function App() {
  const [dogimg, setdogimg] = useState(null);
  const [val,setval]=useState('');
  useEffect(()=>{
    fetch('https://dog.ceo/api/breeds/image/random')
    .then((response)=>response.json()) //convert the respone to JSON
    .then((dt)=>{
      setdogimg(dt.message)  // set the image URL
    })
    .catch((error)=>{
      console.error('enter fetching dog image',error);
    });
  },[val]);
  return (
    <>
    <div>
      <h2>Random Dog Image</h2>
    </div>
    <img src={dogimg} alt=' a Random Image ' style={{width:'300px', height :'500px'}}></img>
    <button onClick={()=>setval(val+1)}>Change</button>
    </>
  )
}

export default App;