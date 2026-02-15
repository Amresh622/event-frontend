import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function CreateEvent() {

  const navigate = useNavigate();

  const [event, setEvent] = useState({
    title: "",
    description: "",
    eventDate: "",
    location: "",
    totalSeats: ""
  });

  const handleChange = (e) => {
    setEvent({ ...event, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post("/events", event);
    navigate("/");
  };

  return (
    <div className="container">
      <h1>Create Event</h1>

      <form onSubmit={handleSubmit}>
        <input name="title" placeholder="Title" onChange={handleChange} required />
        <textarea name="description" placeholder="Description" onChange={handleChange} required />
        <input type="date" name="eventDate" onChange={handleChange} required />
        <input name="location" placeholder="Location" onChange={handleChange} required />
        <input type="number" name="totalSeats" placeholder="Total Seats" onChange={handleChange} required />
        <button type="submit">Create</button>
      </form>
    </div>
  );
}

export default CreateEvent;
