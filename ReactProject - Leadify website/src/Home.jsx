import React, { useEffect, useState, useContext, useMemo } from "react";
import { Context } from "./App";
import { FaHeart, FaRegHeart, FaUserAlt, FaVolumeUp } from "react-icons/fa";
import { FaMicrophone } from "react-icons/fa6";
import { HiSpeakerphone } from "react-icons/hi";

export default function Home() {
  const [leaders, setLeaders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedLeader, setSelectedLeader] = useState(null); 

  const { favorites, toggleFavorite, userEmail, setPage, searchText } = useContext(Context);



  // Load favorites and users from localstorage

  useEffect(() => {    
    fetch("https://leaders-api-finals.onrender.com/leaders")
      .then((res) => {
        if (!res.ok) throw new Error("Network response was not ok");
        return res.json();
      })
      .then((data) => {
        setLeaders(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || "Something went wrong");
        setLoading(false);
      });
  }, []);


   // Optimize the filtering leader by Search

  const filteredLeaders = useMemo(() => {  
    if (searchText.trim() === "") 
    return leaders;

    return leaders.filter((leader) =>
      leader.name.toLowerCase().includes(searchText.toLowerCase())
    );
  }, [leaders, searchText]);

  const speakText = (text) => {
    const utterance = new SpeechSynthesisUtterance(text);
    window.speechSynthesis.speak(utterance);
  };

  if (loading) return <div className="text-center mt-10">Loading...</div>;
  if (error) return <div className="text-center mt-10 text-red-500">Error: {error}</div>;

  // If a leader is selected, show detail view
  if (selectedLeader) {
    return (

      <div className="container mx-auto p-6">

        {/*Back to Home */}

        <button
          onClick={() => setSelectedLeader(null)}
          className="mb-4 px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
        >
          ← Back to Home
        </button>

        <div className="bg-black text-white p-6 rounded-lg shadow-lg   min-h-screen">
           <div className="flex flex-col items-center">
              <h2 className="text-white mb-5 font-bold">{selectedLeader.titlename}</h2>
                <img
                  src={selectedLeader.image}
                  alt={selectedLeader.name}
                  className="w-full max-w-sm object-cover rounded mb-4"
                />
                <h2 className="text-3xl font-bold mb-2">{selectedLeader.name}</h2>
                <p className="mb-2">
                  <strong>Born:</strong> {selectedLeader.birthplace}
                </p>
                <p className="mb-4">{selectedLeader.achievements}</p>
                <blockquote className="italic mb-4">"{selectedLeader.quotes}"</blockquote>
                <p className="mb-6">
                  <strong>Role model for:</strong> {selectedLeader.roleModel}
                </p>
                <p className="text-white">{selectedLeader.overview}</p>

                <button
                  onClick={() =>
                    speakText(
                      `${selectedLeader.name}, born in ${selectedLeader.birthplace}. Their achievements are ${selectedLeader.achievements} ${selectedLeader.overview}`
                    )
                  }
                  className="bg-purple-500 px-4 py-2 rounded text-white"
                >
                  <FaVolumeUp className="inline mr-2" /> Speak Info
                </button>

                <button
                  onClick={() => {
                    if (!userEmail) {
                      alert("Please login to add to favorites.");
                      setPage("Login");
                      return;
                    }
                    toggleFavorite(selectedLeader.id);
                  }}
                  className={`mt-4 px-4 py-2 rounded ${
                    favorites.includes(selectedLeader.id)
                      ? "bg-red-600 text-white"
                      : "bg-gray-300 text-black"
                  }`}
                >
                  {favorites.includes(selectedLeader.id) ? "Remove Favorite" : "Add to Favorites"}
                </button>
          </div>
        </div>
      </div>
    );
  }

  // Default: show list of leader cards
  return (
    <div className="min-h-screen  py-10">
      <div className="container mx-auto  overflow-hidden p-10 rounded-2xl">
        <h1 className="text-4xl font-extrabold text-center mb-10 text-orange-600 drop-shadow-lg">Leaders</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 w-300">
          {filteredLeaders.map((leader) => (
            <div
              key={leader.id}
              className="  text-black  rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300 hover:scale-110 cursor-pointer  backdrop-blur-md bg-black/10 border border-white/20 shadow-[0_4px_30px_rgba(255,255,255,0.1)] rounded-xl p-6 text-white"  
              onClick={() => setSelectedLeader(leader)} // <-- open detail on click
            >
              <div className="items-center">
                <button
                  onClick={(e) => {
                    e.stopPropagation(); // Prevent card click bubbling
                    
                    if (!userEmail) {
                      alert("Please login to add to favorites.");
                      setPage("Login");
                      return;
                    }
                    toggleFavorite(leader.id);
                    setPage("Favorite");
                  }}
                  className="text-3xl text-red-500 p-2 focus:outline-none"
                  title={
                    favorites.includes(leader.id)
                      ? "Remove from favorites"
                      : "Add to favorites"
                  }
                >
                  {favorites.includes(leader.id) ? (
                    <FaHeart className="text-Orange-100 text-3xl" />
                    
                  ) : (
                    <FaRegHeart className="text-Orange-400 text-3xl" />
                  )}
                </button>

               <h2 className="text-center font-bold mb-5">{leader.titlename}</h2>
                <img
                  src={leader.image}
                  alt={leader.name}
                  className="w-full h-90 object-cover"
                />
               </div>
               
              <div className="p-2">
                <div className="h-20 ">
                <h2 className="text-xl font-semibold mb-2">{leader.name}</h2>
                
                 
                <blockquote className="italic text-gray-500 text-sm mb-2">
                  "{leader.quotes}"
                </blockquote>
                 
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
