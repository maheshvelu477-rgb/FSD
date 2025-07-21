import React,{useState,useEffect} from 'react';

function colorChange () {
const [bgColor,setBgColor]=useState('white');

useEffect(()=>{
  const handleKey=(e)=>{
    switch(e.key){
      case 'ArrowUp':
      setBgColor('lightgreen');
      break;
      case 'ArrowDown':
      setBgColor('lightpink');
      break;  
    }

  };
  
  window.addEventListener('keydown',handleKey);
  return ()=>window.removeEventListener('keydown',handleKey);
},[]);

}
  export default colorChange;
