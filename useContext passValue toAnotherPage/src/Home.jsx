 import React, { useContext,useState } from "react";
 import { Context } from "./App";
 import './App.css'

 function Home(){
    const {Username}=useContext(Context);
 return(
    <div style={containerStyle}>
        <h1>Welcome to HomePage {Username || "Guest"}!!</h1>
    </div >
 )

 }export default Home;
 const containerStyle={
    marginLeft:"150%"
 }