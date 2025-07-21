 import React, { useContext,useState } from "react";
 import { Context } from "./App";

function Login(){

    const{setUsername, setPage}=useContext(Context);
    const [input, setInput]=useState("");
    const handlelogin =()=>{
       setUsername(input); // Save the username in Context
       setPage("Home"); // Switch to home page
    }
    
    return(
        <div style={containerStyle}>
        <input type="text" placeholder="Enter a name" onChange={(e)=>setInput(e.target.value)} style={inputStyle}/>
        <button onClick={handlelogin} style={buttonStyle}>Login</button>
        </div>
    )
} 
// styles

const containerStyle={
    textAlign:"center",
    marginTop:"50px"
};
const inputStyle ={
    padding : '10px',
    margin:'10px',
    fontSize:'16px'
};
const buttonStyle={
    padding:'10px 20px',
    fontSize:'16px',
    cursor:'pointer'
};
export default Login;