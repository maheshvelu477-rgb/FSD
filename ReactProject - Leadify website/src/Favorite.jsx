import React, { useContext, useEffect, useState } from "react";
import { Context } from "./App";
import { FaHeart } from "react-icons/fa";

export default function Favorite() {
  const { favorites, userEmail, toggleFavorite } = useContext(Context);
  const [leaders, setLeaders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!userEmail) return; // Don't fetch if user not logged in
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
  }, [userEmail]);

  if (!userEmail)
    return <p className="text-center mt-10">Please login to view favorites.</p>;
  if (loading) return <div className="text-center mt-10">Loading...</div>;
  if (error)
    return <div className="text-center mt-10 text-red-500">Error: {error}</div>;

  const favoriteLeaders = leaders.filter((leader) =>
    favorites.includes(leader.id)
  );

  if (favoriteLeaders.length === 0)
    return <p className="text-center mt-10">You have no favorite leaders yet.</p>;

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">My Favorites</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {favoriteLeaders.map((leader) => (
          <div
            key={leader.id}
            className="bg-white shadow-md rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300 relative"
          >
            <button
              onClick={() => toggleFavorite(leader.id)}
              title="Remove Favorite"
              className="absolute top-2 right-2 text-3xl text-red-500 focus:outline-none"
            >
              <FaHeart className="text-orange-400 text-3xl" />
            </button>
            <img
              src={leader.image}
              alt={leader.name}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h2 className="text-xl font-semibold mb-2">{leader.name}</h2>
              <p className="text-gray-600 mb-1">
                <strong>Born:</strong> {leader.born}
              </p>
              <p className="text-gray-700 text-sm mb-2">
                {leader.achievements}
              </p>
              <blockquote className="italic text-gray-500 text-sm mb-2">
                "{leader.quotes}"
              </blockquote>
              <p className="text-gray-600 text-xs">
                Role model for: {leader.roleModel}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
