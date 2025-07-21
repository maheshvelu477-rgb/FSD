import React, { useState } from 'react'
 import Nav from './Nav';
 import Login from './Login';
 import Home from './Home';
 import Product from './Product';
 import Invoice from './Invoice';

 
// Create  Context
export const Context =React.createContext();

function App() {
  const [Username, setUsername] = useState('') // To store the username
  const [page, setPage]=useState('Login');// To manage current page
  const [cart, setCart]=useState([]);// To store all products added to the cart

  return (
    <Context.Provider value={{Username, setUsername, setPage, cart, setCart}}>
      <Nav setPage={setPage}/>  
      {page =="Login"?<Login/>:""}
      {page =="Home"?<Home/>:""}
      {page =="Product"?<Product/>:""}
      {page =="Invoice"?<Invoice/>:""}
    </Context.Provider>
  );
}
export default App;
