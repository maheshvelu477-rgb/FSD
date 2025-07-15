import { useRef } from 'react'
import f1 from "./flower1.jfif"
import f2 from "./flower2.jfif"
import f3 from "./flower3.jfif"

import './App.css'
import { useState } from 'react'

 
const ImageGallery= () => {
  const galleryRef = useRef(null);

  const scrollNext = () => {
    galleryRef.current.scrollBy({left:300, behaviour: 'smooth'});
  };
  const scrollPrev = () => {
    galleryRef.current.scrollBy({left:-300,behaviour: 'smooth'});
  };
  return(
    <div style={{textAlign:'center',marginTop:'50px'}}>
      <h1 style={{color:'black'}}>Image Gallery</h1>
      <div ref={galleryRef} style={{display:'flex',overflowX: 'scroll',gap: '10px',padding:'10px',maxWidth:'600px',margin:'auto'}}>
        <img src={f1} style={{width:'500px', height:'600px'}}/>
        <img src={f2} style={{width:'500px', height:'600px'}}/>
        <img src={f3} style={{width:'500px', height:'600px'}}/>
        <img src={f1} style={{width:'500px', height:'600px'}}/>
        <img src={f2} style={{width:'500px', height:'600px'}}/>
      </div>
      <button onClick={scrollPrev} style={{padding:'10px 20px',backgroundColor:'hotpink',color:'whitesmoke',border:'none',borderRadius:'5px',cursor:'pointer',marginRight:'10px'}}>Previous Image</button>
      <button onClick={scrollNext} style={{padding:'10px 20px',backgroundColor:'hotpink',color:'whitesmoke',border:'none',borderRadius:'5px',cursor:'pointer',marginRight:'10px'}}>Next Image</button>
    </div>
  )
}
export default ImageGallery;