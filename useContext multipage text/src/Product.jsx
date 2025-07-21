 import React, { useContext,useState } from "react";
 import { Context } from "./App";

 function Product (){
         const{Username}=useContext(Context);
     return(
        <div  style={containerStyle}>
            <h1>Product page</h1>
            <h2>Welcome  {Username || "Guest"}!! Explore our produts</h2>
        </div>
     )

 } 
 const containerStyle={
    textAlign:'center',
    marginTop:'50px'
 }
 export default Product;