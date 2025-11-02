import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./home.css";
function User() {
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
  const deleteTalent = async (id) => {
    alert("Are you sure you want to delete this talent?");
    try {
      const res = await fetch(`http://localhost:2000/api/talent/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        fetchTalents();
      }
    } catch (err) {
      console.log("Error deleting talent:", err);
    }
  };
  const logout = async () => {
    try {
      const res = await fetch("http://localhost:2000/api/user/logout", {
        method: "POST",
      });
      if (res.ok) {
        navigate("/login");
      }
    } catch (err) {
      console.log("Error during logout:", err);
    }
  };
  const updateTalent = (id, image, category, description) => {
    navigate("/updateTalent", {
      state: { id, image, category, description },
    });
  };
  useEffect(() => {
    fetchTalents();
  }, []);

  return (
    <>
      <div className="user-header">
        <button
          onClick={() => {
            navigate("/talent");
          }}
        >
          Add Talent
        </button>
        <button onClick={logout}> Logout</button>
      </div>

      <div>
        <div className="talents-container">
          {talents.map((talent) => (
            <div className="talent-card" key={talent._id}>
              <img src={talent.image} alt="talent" />
              <h3>{talent.category}</h3>
              <p>{talent.description}</p>
              <div className="button">
                <button
                  onClick={() => {
                    updateTalent(
                      talent._id,
                      talent.image,
                      talent.category,
                      talent.description
                    );
                  }}
                >
                  Update
                </button>
                <button
                  onClick={() => {
                    deleteTalent(talent._id);
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
export default User;
