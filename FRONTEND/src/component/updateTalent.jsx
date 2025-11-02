import React from "react";
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./talent.css";
function UpdateTalent() {
  const navigate = useNavigate();
  const location = useLocation();
  const {
    id,
    image: initialImage,
    category: initialCategory,
    description: initialDescription,
  } = location.state || {};
  const [image, setImage] = useState(initialImage);
  const [category, setCategory] = useState(initialCategory);
  const [description, setDescription] = useState(initialDescription);
  const updateTalent = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`http://localhost:2000/api/talent/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image, category, description }),
      });
      if (res.ok) {
        const data = await res.json();
        navigate("/user");
      }
    } catch (err) {
      console.log("Error updating talent:", err);
    }
  };
  return (
    <div>
      <h2>Update Talent</h2>
      <form onSubmit={updateTalent}>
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
        <button type="submit">Update Talent</button>
      </form>
    </div>
  );
}
export default UpdateTalent;
