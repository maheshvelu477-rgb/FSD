import React, { useContext, useState } from "react";
import { Context } from "./App";

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const {setPage}=useContext(Context);

  const handleSignup = (e) => {
    e.preventDefault();

    if (!name || !email || !password) {
      setError("All fields are required");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setError("Invalid email format");
      return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    const existingUser = users.find(
      (user) => user.email === email.trim().toLowerCase()
    );
    if (existingUser) {
      setError("Email already registered");
      return;
    }
    users.push({ name, email: email.trim().toLowerCase(), password });
    localStorage.setItem("users", JSON.stringify(users));

    alert("Signup successful! You can now login.");
    setPage("Login");
    
  };

  return (
  <div className="p-4"> 
    <div className="p-4 max-w-md mx-auto bg-gray-300  rounded-xl mt-20 hover:translate-x-5 hover:shadow-lg shadow-md">
      <h2 className="text-xl font-bold mb-3 text-center mt-5">Sign Up</h2>
      {error && <p className="text-red-600 mb-2">{error}</p>}

      <form onSubmit={handleSignup} className="space-y-2">
        <label htmlFor="name" className="d-block  ml-10">
          Name:
        </label>
        <input
          type="text"
          placeholder="Enter your Name"
          value={name}
          id="name"
          onChange={(e) => setName(e.target.value)}
          className="w-80 p-2 border rounded d-block  ml-10"
        /><br/>
        <label htmlFor="email" className="d-block  ml-10">
          Email:
        </label>
        <input
          type="email"
          placeholder="Enter your Email"
          value={email}
          id="email"
          onChange={(e) => setEmail(e.target.value)}
          className="w-80 p-2 border rounded d-block   ml-10"
        /><br/>
        <label htmlFor="password" className="d-block  ml-10">
          Password:
        </label>
        <input
          type="password"
          placeholder="Enter your Password"
          value={password}
          id="password"
          onChange={(e) => setPassword(e.target.value)}
          className="w-80 p-2 border rounded d-block  ml-10"
        /><br/>
        <button
          type="submit"
          className="w-50 bg-blue-600 text-indigo-800 hover:text-white py-2 rounded mt-5 ml-25"
          style={{background:"linear-gradient(to top left,green, orange)"}}

        >
          Sign Up
        </button>
        <p className="ml-8 mt-5"> Do you have already account? You can <a className="text-blue-500 cursor-pointer underline" onClick={()=>setPage("Login")}>Login</a> here </p>
      </form>
    </div>
  </div>   
  );
}

export default Signup;
