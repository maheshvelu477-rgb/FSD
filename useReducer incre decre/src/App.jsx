import { useReducer } from 'react'
const Actions ={
  INCREMENT:"increment",
  DECREMENT:"decrement",
  RESET:'reset'
}
//step 1: Define Initial State
const initialState=0;
// Step 2: Define the Reducer Function
const reducer= (state, action)=>{
  switch (action){
  case Actions.INCREMENT:
  return state+1;
  case Actions.DECREMENT:
  return state-1;
  case Actions.RESET:
  return initialState;
  default:
  return state;  // Return current state without any changes  
  }
};
//step 3: Define the component

function counting(){
  const [count,dispatch]=useReducer(reducer, initialState);
  return(
    <div>
      <h1>Count:{count}</h1>
      <button onClick={()=>dispatch(Actions.INCREMENT)}>Increment</button>
      <button onClick={()=>dispatch(Actions.DECREMENT)}>Decrement</button>
      <button onClick={()=>dispatch(Actions.RESET)}>Reset</button>
    </div>
  )
}export default counting;
 