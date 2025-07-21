import React, { useEffect, useRef, useState } from 'react';
import F1 from './flower1.jfif';
import F2 from './flower2.jfif';
import F3 from './flower3.jfif';

const ImageCarousel=()=>{
  const [index, setIndex]=useState(0); // state to to tarck the current image index
  const images=[F1,F2,F3,F1]
  const carouselRef =useRef(null)// Ref to reference the image container
  // Function to fo to the next image
  const nextImage=()=>{
    setIndex((index+1)); // Increment index , and reset to 0 when reacting the end
    if(index==images.length-1){
      setIndex(0);
    }
  }
  // Automatically change the image every 3 seconds
  useEffect(()=>{
    const interval=setInterval(nextImage,3000);
      return ()=> clearInterval(interval);
  },[index]);
  return (
    <div style={{textAlign: 'center', marginTop:'50px'}}>
      <h1>Image carousel</h1>
      {/* Carousel conatiner*/}
      <div
      ref={carouselRef}
      style={{
        width:'600px',
        height:'300px',
        overflow:'hidden',
        margin:'auto',
        borderRadius:'10px'
      }}
      >
      <img
      src={images[index]}
      alt={`image ${index+1}`}
      style={{
        width:'100%',
        height:'100%',
        objectFit:'cover',
        transition:'opacity 1s ease-in-out', // smooth transition between images
      }}
      />
      </div>
    </div>
  )
}
export default ImageCarousel;
// Array of image paths (assuming images are imported properly)
// const backgroundImages = [F1, F2, F3];

// function AutomaticChange() {
//   const indexRef = useRef(0); 

//   useEffect(() => {
//     const intervalId = setInterval(() => {
      
//       if (indexRef.current){
//         indexRef.current.ScrollTo({behavior:'smooth'}) 
//       }
//       // indexRef.current.scrollBy({ behaviour: 'smooth'});
      
//       if(indexRef.current < backgroundImages.length-1){
//         indexRef.current +=1;
//       }
//       else{
//         indexRef.current=0;
//       }
       
//     }, 1000);

//     return () => clearInterval(intervalId); // cleanup on unmount
//   },[indexRef.current]);

//   return (
//     <div ref={indexRef} style={{ textAlign: 'center', padding: '20px', color: '#fff', scrollBehavior:"smooth",left:300 }}>
//       <h1>Background Image Rotator</h1>
//       <p>The background changes every 2 seconds.</p>
//     </div>
//   );
// }

// export default AutomaticChange;
