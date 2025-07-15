import { useState, useRef} from 'react'

const StopWatch=()=>{
  const [time, setTime]=useState(0); // state to tracj the elapsed time in seconds
  const intervalRef =useRef(null); // ref to store the interval ID
  // Start stopwatch
  const StartStopWatch=()=>{
    if(intervalRef){
      intervalRef.current= 
      setInterval(()=>{
        setTime((time)=>time+1);
        // increament time by 1 seconds
      }, 1000);
    }
  }

  // stop watch
  const StopStopWatch=()=>{
    clearInterval(intervalRef.current); // clear the interval to stop the stopWatch
    intervalRef.current=null; // reset the Ref
  };

  // Reset Stop watch
  const resetStopWatch=()=>{
    clearInterval(intervalRef.current); // stop the stopwatch
    intervalRef.current=null;
    setTime(0); // Reset the time
   }

   return (
    <div style={{textAlign:"center" , marginTop:"50px"}}>
      <h1>UseRef StopWatch</h1>
      <h2> {time} Seoconds</h2>
      <h2>{intervalRef.current}</h2>
      <button onClick={StartStopWatch} style={{padding:"8px 12px"}}>Start</button>    
      <button onClick={StopStopWatch} style={{padding:"8px 12px"}}>Stop</button>      
      <button onClick={resetStopWatch} style={{padding:"8px 12px"}}>Reset</button>      
  
    </div>
   )

}

 

export default StopWatch;
