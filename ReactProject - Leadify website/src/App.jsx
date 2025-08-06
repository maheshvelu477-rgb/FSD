import React, { useState, useReducer, createContext, useCallback, useEffect } from "react";
import Nav from "./Nav";
import Home from "./Home";
import Login from "./Login";
import Signup from "./Signup";
import Favorite from "./Favorite";
import About from "./About";
import Footer from "./Footer";
import Contact from './Contact';

export const Context = createContext();

// useState =>  manages individual pieces of state(page, userEmail, userName, searchText)
// useReducer => Manages complex state logic - here for favorites
// creates a global context for state sharing
// useCallback => Optimizes functions to avoid re=creating on every render

export default function App() {
  const [page, setPage] = useState("Home"); 
  const [userEmail, setUserEmail] = useState(localStorage.getItem("loggedInEmail") || "");
  const [userName, setUserName] = useState(localStorage.getItem("loggedInName") || "");
  const [searchText, setSearchText] = useState("");

  const allFavorites = JSON.parse(localStorage.getItem("favorites")) || {};
  const initialFavorites = allFavorites[userEmail] || [];

  // Reducer function for managing favorites
  function reducer(state, action) {
    let allFavorites = JSON.parse(localStorage.getItem("favorites")) || {};

    if (action.type === "ADD") {
      const updated = state.concat(action.id);
      allFavorites[userEmail] = updated;
      localStorage.setItem("favorites", JSON.stringify(allFavorites));
      return updated;

    } else if (action.type === "REMOVE") {
      const updated = state.filter((item) => item !== action.id);
      allFavorites[userEmail] = updated;
      localStorage.setItem("favorites", JSON.stringify(allFavorites));
      return updated;

    } else if (action.type === "RESET") {
      return action.data;
    } else {
      return state;
    }
  }

  const [favorites, dispatch] = useReducer(reducer, initialFavorites);

  // ✅ New useEffect: Reload user's favorites after login
  useEffect(() => {
    if (userEmail) {
      const allFavorites = JSON.parse(localStorage.getItem("favorites")) || {};
      const userFavorites = allFavorites[userEmail] || [];
      dispatch({ type: "RESET", data: userFavorites });
    }
  }, [userEmail]);

  // useCallback to toggle favorites
  const toggleFavorite = useCallback(
    (id) => {
      if (favorites.includes(id)) {
        dispatch({ type: "REMOVE", id: id });
      } else {
        dispatch({ type: "ADD", id: id });
      }
    },
    [favorites]
  );

  // useCallback to handle logout
  const logout = useCallback(() => {
    setUserEmail("");
    setUserName("");
    setPage("Home");
    localStorage.removeItem("loggedInEmail");
    localStorage.removeItem("loggedInName");
    dispatch({ type: "RESET", data: [] }); // clear favorites
  }, []);

  return (
    <Context.Provider
      value={{
        page,
        setPage,
        userEmail,
        setUserEmail,
        userName,
        setUserName,
        favorites,
        toggleFavorite,
        logout,
        searchText,
        setSearchText,
      }}
    >
      <div className="flex flex-col min-h-screen">
        <Nav />
        <main className="flex-grow">
          {page === "Home" && <Home />}
          {page === "Login" && <Login />}
          {page === "Signup" && <Signup />}
          {page === "Favorite" && <Favorite />}
          {page === "About" && <About />}
          {page === "Contact" && <Contact />}
        </main>
        <Footer />
      </div>
    </Context.Provider>
  );
}