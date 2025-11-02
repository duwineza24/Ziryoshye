import React from "react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./talent.css";

function Talent() {
  const navigate = useNavigate();

  const [image, setImage] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [talents, setTalents] = useState([]);

  const createTalent = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:2000/api/talent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image, category, description }),
      });
      if (res.ok) {
        const data = await res.json();
        setImage("");
        setCategory("");
        setDescription("");
        fetchTalents();
      }
    } catch (err) {
      console.log("Error creating talent:", err);
    }
  };
  return (
    <div>
      <h2>Create Talent</h2>
      <form onSubmit={createTalent}>
        <div>
          <label>Image URL:</label>
          <input
            type="text"
            value={image}
            onChange={(e) => setImage(e.target.value)}
          />
        </div>
        <div>
          <label>Category:</label>
          <input
            type="text"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />
        </div>
        <div>
          <label>Description:</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          ></textarea>
        </div>
        <button type="submit">Create Talent</button>
        <a
          onClick={() => {
            navigate("/user");
          }}
        >
          Back
        </a>
      </form>
    </div>
  );
}
export default Talent;
