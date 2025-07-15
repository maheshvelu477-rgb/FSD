import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
function App() {
  const [val1, setVal1] = useState("");
  const [val2, setVal2] = useState("");
  const [val3, setVal3] = useState("");
  const [val4, setVal4] = useState("");
  const [val5, setVal5] = useState("");
  const [result, setResult]=useState("");
  const [grade, setGrade] = useState("");

  const final =()=>{
    const num1=parseFloat(val1);
    const num2=parseFloat(val2);
    const num3=parseFloat(val3);
    const num4=parseFloat(val4);
    const num5=parseFloat(val5);
    if(isNaN(num1) || isNaN(num2) || isNaN(num3) ||isNaN(num4) ||isNaN(num5) ){
      setResult ("enter a number")
      return
      }
        else{
            const percentage=(num1+num2+num3+num4+num5)/5;
            setResult (`The percentage is : ${percentage.toFixed(2)} %`);

        switch(true){
          case percentage >=90:
              setGrade ("Grade : A+");
              break;
          case percentage >=80:
              setGrade ("Grade : A");
              break;
          case percentage >=70:
              setGrade ("Grade: B+");
              break;
          case percentage >=60:
              setGrade ("Grade: B");
              break;         
          case percentage >=50:
              setGrade ("Grade: C+");
              break;
          default: 
                setGrade ("Grade: Fail");
                break;      
          }
    }
  }
  return (
     <div>
      <h2>Find the Total Percentage</h2>
      <label for="mark1">Subject 1 :</label><input id='mark1' value={val1} onChange={(e)=>setVal1(e.target.value)} type='number' placeholder='Enter obtained Marks'/><br/>
      <label for="mark2">Subject 2 :</label><input id='mark2' value={val2} onChange={(e)=>setVal2(e.target.value)} type='number' placeholder='Enter obtained Marks'/><br/>
      <label for="mark3">Subject 3 :</label><input id='mark3' value={val3} onChange={(e)=>setVal3(e.target.value)} type='number' placeholder='Enter obtained Marks'/><br/>
      <label for="mark4">Subject 4 :</label><input id='mark4' value={val4} onChange={(e)=>setVal4(e.target.value)} type='number' placeholder='Enter obtained Marks'/><br/>
      <label for="mark5">Subject 5 :</label><input id='mark5' value={val5} onChange={(e)=>setVal5(e.target.value)} type='number' placeholder='Enter obtained Marks'/>
      <br/>
      <br></br>
      <button onClick={final}> Result </button>
      <p> {result} </p>
      <p>{grade}</p>
      </div>
  )
}export default App