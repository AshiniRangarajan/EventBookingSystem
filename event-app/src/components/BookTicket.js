import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { fetchEvents } from "../api/eventAPI";

const BookTicket = () => {
  const { id } = useParams();  
  const [event, setEvent] = useState(null);
  const [ticketCount, setTicketCount] = useState(1);
  const [name, setName] = useState("");
  const [booked, setBooked] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const loadEvent = async () => {
      const events = await fetchEvents();
      const selectedEvent = events.find((e) => e._id === id);
      setEvent(selectedEvent);
    };
    loadEvent();
  }, [id]);

  const handleBooking = () => {
    if (name && ticketCount > 0 && event) {
      const bookingDetails = {
        eventName: event.eventName,
        ticketPrice: event.ratePerPerson,
        ticketCount: ticketCount,
        bookedAt: new Date().toLocaleDateString(),
      };

      const previousBookings = JSON.parse(localStorage.getItem("bookedTickets")) || [];
      previousBookings.push(bookingDetails);
      localStorage.setItem("bookedTickets", JSON.stringify(previousBookings));

      setBooked(true);
      setTimeout(() => {
        navigate("/booked-tickets");
      }, 2000);
    }
  };

  if (!event) return <p>Loading event details...</p>;

  return (
    <div className="book-ticket-form">
      <h2>Book Tickets for {event.eventName}</h2>
      <p><strong>Ticket Price:</strong> ₹{event.ratePerPerson}</p>
      <p><strong>Date:</strong> {new Date(event.eventDate).toLocaleDateString()}</p>
      
      <label>Full Name:</label>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter your name"
      />

      <label>Number of Tickets:</label>
      <input
        type="number"
        value={ticketCount}
        onChange={(e) => setTicketCount(parseInt(e.target.value, 10))}
        min="1"
      />

      <button onClick={handleBooking}>Book Now</button>

      {booked && <p className="success-message">Booked successfully!</p>}
    </div>
  );
};

export default BookTicket;
