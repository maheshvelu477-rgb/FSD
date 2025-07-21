 import React, { useContext,useState } from "react";
 import { Context } from "./App";

 function Home(){
         const{Username}=useContext(Context);
     return(
        <div  style={containerStyle}>
            <h1>Welcome to Homepage {Username || "Guest"}!! </h1>
        </div>
     )

 } 
 const containerStyle={
    textAlign:'center',
    marginTop:'50px'
 }
 export default Home;