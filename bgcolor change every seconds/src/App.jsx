// change the color of the body om each second:

import React, {useState,useEffect} from 'react';

function App(){
// Array of 10 Colors
const colors=['red','green','blue','yellow','orange','purple','pink','cyan','brown','gray']

// state to hold the current index of the color in the array
const [currentColorIndex,setCurrentColorIndex]=useState(0);
//useEffect to change the background color automatically at intervals

useEffect(()=>{
    //set an interval to change the background color every second (100 milli seconds)

    const intervalid =setInterval(()=>{

        //update the background color based on the current index
        document.body.style.backgroundColor=colors[currentColorIndex];
        //Move to the next color, and loop back to the first color if necessary
        
        setCurrentColorIndex (currentColorIndex+1);
    },1000)  // 2000 ms(1 second)
    return ()=>clearInterval(intervalid);
},[]); // Re-run whenever currentColorIndex changes

 
}export default App;