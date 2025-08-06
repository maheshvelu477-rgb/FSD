import React, { useContext, useState } from "react";                              
import { Context } from "./App";                            

function Login() {
  const {setUserEmail, setPage, setUserName } = useContext(Context);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email || !password) {
      setError("All fields are required");
      return;
    }
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find(
      (u) => u.email === email.trim().toLowerCase() && u.password === password
    );

    if (!user) {
      setError("Invalid email or password");
      return;
    }

    localStorage.setItem("userEmail", user.email);
    setUserEmail(user.email);
    setUserName(user.name);
    setPage("Home");

    const allFavorites = JSON.parse(localStorage.getItem("favorites")) || {};
    dispatch({ type: "RESET", data: allFavorites[user.email] || [] });
  };

  return (
  <div className="min-h-screen p-4">
    <div className="p-4 max-w-md mx-auto bg-gray-300 rounded-xl mt-20 hover:translate-x-5 hover:shadow-lg shadow-md  ">
      <h2 className="text-xl font-bold mb-3 text-center mb-5 mt-5 ">Login form</h2>

      {error && <p className="text-red-600 mb-2">{error}</p>}

      <form className="space-y-2" onSubmit={handleLogin}>
        <label for="email" className="d-block mb-5 ml-10">
          Email:
        </label><br/>
        <input
          className="w-80 p-2 border rounded d-block ml-10  mb-5"
          type="email"
          placeholder="Enter your Email"
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        /><br/>

        <label for="pass" className="d-block mb-5 ml-10">
          Password:
        </label>
        <br/>
        <input
          className="w-80 p-2 border rounded d-block  mb-5 ml-10"
          type="password"
          placeholder="Enter your password"
          id="pass"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          className="w-50 bg-blue-600 text-indigo-800 py-2 rounded ml-25 hover:focus hover:text-white cursor-pointer"
          style={{background:"linear-gradient(to top left,green, orange)"}}
          type="submit"
        >
          Login
        </button>
        <p className="ml-15 mt-3">Do you haven't an account? <a className="cursor-pointer text-blue-500 underline" onClick={()=>setPage("Signup")}>Sign Up</a></p>
      </form>
    </div>
  </div>  
  );
}

export default Login;
