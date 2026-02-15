import { useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";

function Register() {

  const { id } = useParams();

  const [popup, setPopup] = useState(null);

  const [user, setUser] = useState({
    userName: "",
    userEmail: ""
  });

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post(`/register/${id}`, user);

      setPopup({
        type: "success",
        message: "Registration Successful! Ticket: " + res.data.ticketNumber
      });

      setUser({ userName: "", userEmail: "" });

      setTimeout(() => {
        setPopup(null);
      }, 4000);

    } catch (err) {
      setPopup({
        type: "error",
        message: err.response?.data?.message || "Something went wrong"
      });

      setTimeout(() => {
        setPopup(null);
      }, 4000);
    }
  };

  return (
    <div className="container">
      <h1>Register</h1>

      <form onSubmit={handleSubmit}>
        <input
          name="userName"
          placeholder="Your Name"
          value={user.userName}
          onChange={handleChange}
          required
        />

        <input
          name="userEmail"
          placeholder="Your Email"
          value={user.userEmail}
          onChange={handleChange}
          required
        />

        <button className="primary-btn" type="submit">
          Register
        </button>
      </form>

      {popup && (
        <div className={`popup ${popup.type}`}>
          {popup.message}
        </div>
      )}
    </div>
  );
}

export default Register;
