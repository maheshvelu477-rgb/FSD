import React, {useState,useContext} from 'react';
import { Context } from './App';
 
function Nav({setPage}){
    return(
        
        <nav style={navStyle}>
            <button style={buttonStyle} onClick={()=>setPage("Login")}>Login</button>
            <button style={buttonStyle} onClick={()=>setPage("Home")}>Home</button>
        </nav>
         
    )

}
 const navStyle={
    display:"flex",
    padding:'10px',
    marginLeft:"150%",
    backgroundColor:'black',
    justifyContent:'space-around'
 };
 
const buttonStyle={
    padding:'10px 20px',
    fontSize:'16px',
    cursor:'pointer',
    backgroundColor:"white",
    color:"black"
};

export default Nav;