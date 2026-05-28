import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const BookedTickets = () => {
  const [bookedTickets, setBookedTickets] = useState([]);

  useEffect(() => {
    const storedBookings = JSON.parse(localStorage.getItem("bookedTickets")) || [];
    setBookedTickets(storedBookings);
  }, []);

  const handleCancelTicket = (index) => {
    const updatedBookings = bookedTickets.filter((_, i) => i !== index);
    setBookedTickets(updatedBookings);
    localStorage.setItem("bookedTickets", JSON.stringify(updatedBookings));
    
    alert("Ticket cancelled. Amount will be refunded within 24 hours.");
  };

  return (
    <div className="booked-tickets-container">
      <h1>Your Booked Tickets</h1>

      {bookedTickets.length === 0 ? (
        <p>You haven't booked any tickets yet.</p>
      ) : (
        <ul>
          {bookedTickets.map((booking, index) => (
            <li key={index} className="booked-ticket-item">
              <h3>{booking.eventName}</h3>
              <p>Ticket Count: {booking.ticketCount}</p>
              <p>Price: ₹{booking.ticketPrice * booking.ticketCount}</p>
              <p>Booked on: {booking.bookedAt}</p>
              
         
              <button onClick={() => handleCancelTicket(index)} className="cancel-button">
                Cancel Ticket
              </button>
            </li>
          ))}
        </ul>
      )}

      <Link to="/events">
        <button className="back-button">Back to Events</button>
      </Link>
    </div>
  );
};

export default BookedTickets;
