import "./App.css";
import React from "react";
import { useState } from "react";
import Register from "./component/register.jsx";
import Login from "./component/login.jsx";
import Home from "./component/home.jsx";
import Talent from "./component/talent.jsx";
import User from "./component/user.jsx";
import UpdateTalent from "./component/updateTalent.jsx";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { FaSun, FaMoon } from "react-icons/fa";

function App() {
  const [dark, setDark] = useState(false);
  return (
    <div
      className={` min-h-screen transtion-colors-300  ${
        dark ? "bg-black text-white " : " bg-white text-black"
      }  `}
    >
      <div>
        <button
          className="m-4 p-2 rounded-full border-2 border-gray-400 hover:border-blue-500 transition-colors duration-300"
          onClick={() => setDark(!dark)}
        >
          {dark ? <FaSun size={20} /> : <FaMoon size={20} />}
        </button>
      </div>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/talent" element={<Talent />} />
          <Route path="/user" element={<User />} />
          <Route path="/updateTalent" element={<UpdateTalent />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
