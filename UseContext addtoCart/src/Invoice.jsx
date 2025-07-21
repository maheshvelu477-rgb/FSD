 import React, { useContext } from  "react";
 import { Context } from "./App";

 function Invoice() {
 const { cart } = useContext(Context);
        return (
        <div style={containerStyle}>
        <h1>Invoice Page</h1>
        {cart.length > 0 ? (
        <div>
        <h2>Your Cart</h2>
        <ul>
        {cart.map((product, index) => (
        <li key={index}>
        <h3>{product.name}</h3>
        <p>Price: ${product.price}</p>
        </li>
        ))}
        </ul>
        </div>
        ) : (
        <p>Your cart is empty!</p>
        )}
        </div>
        );
 }
 // Styles
 const containerStyle = {
 textAlign: 'center',
 marginTop: '50px'
 };
 export default Invoice;