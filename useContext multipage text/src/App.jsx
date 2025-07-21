import React, { useState } from 'react'
 import Nav from './Nav';
 import Login from './Login';
 import Home from './Home';
 import Product from './Product';
 
// Create  Context
export const Context =React.createContext();

function App() {
  const [Username, setUsername] = useState('') // To store the username
  const [page, setPage]=useState('Login');// To manage current page

  return (
    <Context.Provider value={{Username, setUsername, setPage}}>
      <Nav setPage={setPage}/>  
      {page =="Login"?<Login/>:""}
      {page =="Home"?<Home/>:""}
      {page =="Product"?<Product/>:""}
    </Context.Provider>
  );
}
export default App;
