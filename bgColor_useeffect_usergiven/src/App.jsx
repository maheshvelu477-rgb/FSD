import React, { useState, useEffect } from 'react';

function App() {
  const [inputColor, setInputColor] = useState('');   //Input color holds the value that is given by the user

  const [color, setColor] = useState('');// Color holds the final value, this works when the button is clicked

  // UseState : Remembers things
  // useEffect: does something when the value changes
  useEffect(() => {
    document.body.style.backgroundColor = color;
  }, [color]);

  return (
    <div style={{textAlign:"center", marginLeft:"500px"}}>
      <h1>Change Background Color based user enter</h1>
      <input style={{padding:"10px"}} 
        type="text" 
        placeholder="Enter color" 
        value={inputColor}  // this shows the waht is in  inputcolor
        onChange={(e) => setInputColor(e.target.value)}  // oncghange stores what it is typed in the inputcolor
      />
      <button onClick={() => setColor(inputColor)}>Change Color</button>
    </div>
  );
}

export default App;