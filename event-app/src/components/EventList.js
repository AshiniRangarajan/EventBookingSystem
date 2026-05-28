import React, { useState, useEffect } from "react";
import { fetchEvents } from "../api/eventAPI";
import { useNavigate } from "react-router-dom";

const EventList = () => {
  const [events, setEvents] = useState([]);
  const navigate = useNavigate(); 

  useEffect(() => {
    const loadEvents = async () => {
      const data = await fetchEvents();
      setEvents(data);
    };
    loadEvents();
  }, []);
  const handleBookTicket = (eventId) => {
    navigate(`/book/${eventId}`); 
  };

  return (
    <div className="event-list">
      <h1>Available Events</h1>
      <div className="events-container">
        {events.length > 0 ? (
          events.map((event) => (
            <div key={event._id} className="event-card">
              <h3>{event.eventName}</h3>
              <p><strong>Location:</strong> {event.eventLocation}</p>
              <p><strong>Date:</strong> {new Date(event.eventDate).toLocaleDateString()}</p>
              <p><strong>Ticket Price:</strong> ₹{event.ratePerPerson}</p>
              <button onClick={() => handleBookTicket(event._id)}>Book Tickets</button>
            </div>
          ))
        ) : (
          <p>No events available at the moment.</p>
        )}
      </div>
    </div>
  );
};

export default EventList;
