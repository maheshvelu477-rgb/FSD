// import { useState } from 'react'
// import './App.css'
// import { useEffect } from 'react';

// function App() {
//   const [dogimg, setdogimg] = useState(null);
//   const [val,setval]=useState('');
//   useEffect(()=>{
//     fetch('https://dog.ceo/api/breeds/image/random')
//     .then((response)=>response.json()) //convert the respone to JSON
//     .then((dt)=>{
//       setdogimg(dt.message)  // set the image URL
//     })
//     .catch((error)=>{
//       console.error('enter fetching dog image',error);
//     });
//   },[val]);
//   return (
//     <>
//     <div>
//       <h2>Random Dog Image</h2>
//     </div>
//     <img src={dogimg} alt=' a Random Image ' style={{width:'300px', height :'500px'}}></img>
//     <button onClick={()=>setval(val+1)}>Change</button>
//     </>
//   )
// }

// export default App;



import React, { useEffect, useState } from "react";

function App() {
  const API_KEY = "live_1RxKKMroaHgUYviwEvPU6eF67e7befjQlPf3z7oxIcjtCjiJH1j9s8vgaNurVBpK";
  const url = "https://api.thedogapi.com/v1/images/search?limit=20";

  const [dogs, setDogs] = useState([]);      // store dog images
  const [loading, setLoading] = useState(true); // loading state
  const [error, setError] = useState(null);  // error state

  useEffect(() => {
    fetch(url, {
      headers: {
        "x-api-key": API_KEY,
      },
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error("Network response was not ok");
        }
        return res.json();
      })
      .then((data) => {
        setDogs(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || "Failed to load dog images");
        setLoading(false);
      });
  }, [url]);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ textAlign: "center", color: "#444" }}>20 Random Dog Images</h1>

      {loading && <p style={{ textAlign: "center" }}>Loading dog images...</p>}

      {error && (
        <p style={{ color: "red", textAlign: "center" }}>
          Error: {error}
        </p>
      )}

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "15px",
          justifyContent: "center",
          marginTop: "20px",
        }}
      >
        {dogs.map((dog) => (
          <img
            key={dog.id}
            src={dog.url}
            alt="Dog"
            style={{
              width: "200px",
              height: "200px",
              objectFit: "cover",
              borderRadius: "10px",
              boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
              cursor: "pointer",
              transition: "transform 0.2s ease",
            }}
            onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
            onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
