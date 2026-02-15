import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

function EventList() {

  const [events, setEvents] = useState([]);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    const res = await API.get("/events");
    setEvents(res.data);
  };

  const deleteEvent = async (id) => {
    await API.delete(`/events/${id}`);
    fetchEvents();
  };

  return (
    <div className="container">
      <h1>Event Registration Platform</h1>

      <Link to="/create">
        <button className="primary-btn">Create Event</button>
      </Link>

      {events.map(event => (
        <div key={event.id} className="event-card">
          <h3>{event.title}</h3>
          <p>{event.description}</p>
          <p><b>Date:</b> {event.eventDate}</p>
          <p><b>Location:</b> {event.location}</p>

          <p>
            <b>Seats Remaining:</b>{" "}
            {event.totalSeats > 0 ? (
              <span className="seat-available">{event.totalSeats}</span>
            ) : (
              <span className="seat-full">Full</span>
            )}
          </p>

          {event.totalSeats > 0 && (
            <Link to={`/register/${event.id}`}>
              <button className="primary-btn">Register</button>
            </Link>
          )}

          <button className="delete-btn" onClick={() => deleteEvent(event.id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default EventList;
