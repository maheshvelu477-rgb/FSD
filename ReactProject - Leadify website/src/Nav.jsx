import React, { useContext, useEffect, useRef } from "react";                                   // useRef
import { Context } from "./App";
import { FaSearch } from "react-icons/fa";

  
function Nav() {
  const { userEmail, setPage, logout, userName, setSearchText  } = useContext(Context);
    const inputRef = useRef();
    
 useEffect(() => {
  if (inputRef.current){
    inputRef.current.focus();
  }
  }, []);
 
  const handleFavoriteClick = () => {
    if (!userEmail) {
      alert("Please login to access your favorite leaders.");
      setPage("Login");
      
    } else {
      setPage("Favorite");
    }
  };

  return (
    <nav className="w-full  p-2 text-white bg-white flex justify-between" style={{background:"linear-gradient(to top left,green, orange)"}}>
      <a
        className="text-5xl cursor-pointer text-white font-bold text-orange-900 animate-pulse font-semibold px-4"
        
        onClick={() => setPage("Home")}
      >
        LEADIFY
      </a>

      <div className="ml-auto flex space-x-5 items-center">
        
        {userName ? <p>Hello, {userName}</p> : ""}
        <FaSearch className="text-blue-700 w-5 h-5 hover:text-white " />
        <input
        ref={inputRef}
        type="text"
        placeholder="Search leaders..."
        onChange={(e) => setSearchText(e.target.value)}
        className="p-2 h-12 w-50  bg-transparent border-b-1 hover:focus text-blue-800 hover:text-white"
      />

        <button
          type="button"
          className="p-2 h-12 w-24 cursor-pointer   rounded-xl   text-blue-800 hover:text-white"
          onClick={() => setPage("Home")}
        >
          Home
        </button>
        <button
          type="button"
          className="p-2 h-12 w-24 cursor-pointer   rounded-xl  text-blue-800 hover:text-white"
          onClick={() => setPage("About")}
        >
          About
        </button>
        <button
          type="button"
          className="p-2 h-12 w-24 cursor-pointer   rounded-xl   text-blue-800 hover:text-white"
          onClick={handleFavoriteClick}
        >
          Favorite
        </button>

        <button
          type="button"
          className="p-2 h-12 w-24 cursor-pointer   rounded-xl   text-blue-800 hover:text-white"
          onClick={()=> setPage("Contact")}
        >
          Contact
        </button>

        {userEmail ? (
          <button
            onClick={logout}
            className="p-2 h-12 w-24 cursor-pointer   rounded-xl   text-blue-800 hover:text-white"
          >
            Logout
          </button>
        ) : (
          <>
            <button
              onClick={() => setPage("Login")}
              className="p-2 h-12 w-24 cursor-pointer   rounded-xl   text-blue-800 hover:text-white"
            >
              Login
            </button>
            <button
              onClick={() => setPage("Signup")}
              className="p-2 h-12 w-24 cursor-pointer  rounded-xl  text-blue-800  hover:text-white"
            >
              Sign Up
            </button>
          </>
        )}
        
        {/* <button
            onClick={() => {
              if (
                window.confirm(
                  "Are you sure you want to clear all stored data? This will log you out and delete all users and favorites."
                )
              ) {
                localStorage.clear();
                window.location.reload();
              }
            }}
            className="p-2 h-12 w-36 cursor-pointer border border-red-800 rounded-xl bg-red-600 text-white"
          >
            Clear All Data
        </button> */}
      </div>
    </nav>
  );
}

export default Nav;
