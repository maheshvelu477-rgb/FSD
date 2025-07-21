 import React, { useContext,useState } from "react";
 import { Context } from "./App";

function Nav({setPage}){
    return(
        <nav style={navStyle}>
         <button onClick={()=>setPage('Login')} style={buttonStyle}>Login</button>
         <button onClick={()=>setPage('Home')} style={buttonStyle}>Home</button>
         <button onClick={()=>setPage('Product')} style={buttonStyle}>Product</button>
         <button onClick={()=>setPage('Invoice')} style={buttonStyle}>Invoice</button>
        </nav>
    )
} 
// styles

const navStyle={
    display:"flex",
    justifyContent:"space=around",
    padding:'10px',
    background:'#eee'
};
 
const buttonStyle={
    padding:'10px 20px',
    fontSize:'16px',
    cursor:'pointer'
};
export default Nav;