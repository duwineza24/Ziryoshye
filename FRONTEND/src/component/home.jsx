import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./home.css";
function Home() {
  const navigate = useNavigate();

  const [talents, setTalents] = useState([]);

  const fetchTalents = async () => {
    try {
      const res = await fetch("http://localhost:2000/api/talent");
      const data = await res.json();
      setTalents(data);
    } catch (err) {
      console.log("Error fetching talents:", err);
    }
  };
  useEffect(() => {
    fetchTalents();
  }, []);

  return (
    <>
      <h1>Welcome to the Home Page</h1>
      <button className="btn" onClick={() => navigate("/register")}>
        Go to Register
      </button>

      <div>
        <div className="talents-container">
          {talents.map((talent) => (
            <div className="talent-card" key={talent._id}>
              <img src={talent.image} alt="talent" />
              <h3>{talent.category}</h3>
              <p>{talent.description}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
export default Home;
