 import React, { useContext,useState } from "react";
 import { Context } from "./App";
 
 function InputBox(){
     const [inputvalue,setInputValue]=useContext(Context)
    return(
        <div style={{backgroundColor:'lightgrey', padding:'20px',  textAlign:'center', marginLeft:'600px'}}>
            <h2>Input value and output value display simultaneously</h2>
            <input 
            style={{padding:"10px", 
            borderRadius:'10px', 
            fontSize:'30px'}} 
            type="text" 
            placeholder="Type here..." 
            onChange={(e)=>setInputValue(e.target.value)}
            />
            <h2>{inputvalue}</h2>
        </div>
    )

 }export default InputBox;