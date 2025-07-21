import React, {useState} from 'react' 
import InputBox from './Input' 
// import the component from Input.jsx 
//if you want to use the value (from Context.Provider) on the particular component


export const Context =React.createContext(); 
// The createContext() function is a part of the React Library. 
// Means: Go to the React library , and use its function called createContext.

function App(){
  const [inputvalue,setInputValue]=useState('') // useState to track the input value. 
  //  setInputValue updates the value when user types

return(
 <Context.Provider value={[inputvalue, setInputValue]}> {/* InputBox can now access the value and set function from this Context*/} 
  <InputBox />
 </Context.Provider>

)
}export default App;