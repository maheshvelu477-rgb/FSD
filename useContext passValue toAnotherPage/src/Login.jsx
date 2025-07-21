  import React, { useContext,useState } from "react";
 import { Context } from "./App";

 function Login(){
     const {setUsername, setPage}=useContext(Context);
     const [input, setInput]=useState('');

     const handleClick=()=>{
        setUsername(input);
        setPage('Home');
     }

    return(
        <div style={containerStyle}>
            <input type="text"
            placeholder="Enter your name"
            onChange={(e)=>setInput(e.target.value)}
            />
            <button onClick={handleClick}>Login</button>
        </div>
    )

 }export default Login;
  const containerStyle={
    marginLeft:"150%",
    display:'flex'
 }