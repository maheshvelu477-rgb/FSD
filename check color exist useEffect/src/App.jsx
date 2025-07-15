import { useEffect, useState } from 'react';
import './App.css';

const colors = ["red", "blue", "green", "hotpink", "orange", "tomato", "pink"];

function App() {

  const [inputColor, setInputColor] = useState('');
  const [index, setIndex] = useState(null);

  useEffect(() => {
    if (index !== null && 0 <=index && index < colors.length) {
      document.body.style.backgroundColor = colors[index];
    }
  }, [index]);

  const handleClick = () => {
    const colorIndex = colors.indexOf(inputColor);
      if (colorIndex !== -1) {
      setIndex(colorIndex);
    } else {
      setIndex(document.body.style.backgroundColor = "white")  // whether the color not exist default color "white"
     }
  };

  return (
    <div>
      <h1>Background color change if it exists in the array</h1>
      <input
        type='text'
        placeholder='Enter a color name'
        value={inputColor}
        onChange={(e) => setInputColor(e.target.value.toLowerCase())}
      />
      <button onClick={handleClick}>Show Color</button>
    </div>
  );
}
export default App;
