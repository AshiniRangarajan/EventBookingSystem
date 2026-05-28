import React, { useState, useEffect } from "react";
import { fetchEvents, deleteEvent, updateEvent, createEvent } from "../api/eventAPI";

const AdminDashboard = () => {
  const [events, setEvents] = useState([]);
  const [editingEvent, setEditingEvent] = useState(null);
  const [updatedEvent, setUpdatedEvent] = useState({
    eventName: "",
    eventLocation: "",
    eventDate: "",
    ratePerPerson: "",
  });
  const [newEvent, setNewEvent] = useState({
    eventName: "",
    eventLocation: "",
    eventDate: "",
    ratePerPerson: "",
  });
  const [isAddingEvent, setIsAddingEvent] = useState(false);

  useEffect(() => {
    const loadEvents = async () => {
      const data = await fetchEvents();
      console.log("Fetched Events:", data); 
      setEvents(data || []);
    };
    loadEvents();
  }, []);

  
  const handleEdit = (event) => {
    setEditingEvent(event);
    setUpdatedEvent({
      eventName: event.eventName,
      eventLocation: event.eventLocation,
      eventDate: event.eventDate,
      ratePerPerson: event.ratePerPerson,
    });
  };

  const handleUpdate = async (eventId) => {
    try {
      const updated = await updateEvent(eventId, updatedEvent);
      setEvents(events.map((event) =>
        event._id === eventId ? { ...event, ...updatedEvent } : event
      ));
      setEditingEvent(null);
      setUpdatedEvent({
        eventName: "",
        eventLocation: "",
        eventDate: "",
        ratePerPerson: "",
      });
    } catch (error) {
      console.error("Error updating event:", error);
    }
  };

  const handleDelete = async (eventId) => {
    try {
      await deleteEvent(eventId);
      setEvents(events.filter((event) => event._id !== eventId));
    } catch (error) {
      console.error("Error deleting event:", error);
    }
  };

  const handleAddEvent = async (e) => {
    e.preventDefault();
    if (!newEvent.eventName || !newEvent.eventLocation || !newEvent.eventDate || !newEvent.ratePerPerson) {
      alert("Please fill out all fields.");
      return;
    }
  
    try {
      const addedEvent = await createEvent(newEvent);

      setEvents(prevEvents => [...prevEvents, addedEvent]); // This ensures the list is updated with the new event
      setNewEvent({
        eventName: "",
        eventLocation: "",
        eventDate: "",
        ratePerPerson: "",
      });
      setIsAddingEvent(false);
    } catch (error) {
      console.error("Error adding event:", error);
    }
  };
  

  return (
    <div className="admin-dashboard-container">
      <h1>Admin Dashboard</h1>
      <div className="dashboard-content">
        <div className="event-actions">
          <button
            className="toggle-btn"
            onClick={() => setIsAddingEvent(!isAddingEvent)}
          >
            {isAddingEvent ? "Cancel" : "Add Event"}
          </button>
        </div>

        {isAddingEvent && (
          <div className="form-container">
            <h3>Add New Event</h3>
            <form onSubmit={handleAddEvent} className="event-form">
              <input
                type="text"
                placeholder="Event Name"
                value={newEvent.eventName}
                onChange={(e) =>
                  setNewEvent({ ...newEvent, eventName: e.target.value })
                }
                required
              />
              <input
                type="text"
                placeholder="Event Location"
                value={newEvent.eventLocation}
                onChange={(e) =>
                  setNewEvent({ ...newEvent, eventLocation: e.target.value })
                }
                required
              />
              <input
                type="date"
                value={newEvent.eventDate}
                onChange={(e) =>
                  setNewEvent({ ...newEvent, eventDate: e.target.value })
                }
                required
              />
              <input
                type="number"
                placeholder="Ticket Price"
                value={newEvent.ratePerPerson}
                onChange={(e) =>
                  setNewEvent({ ...newEvent, ratePerPerson: e.target.value })
                }
                required
              />
              <button type="submit">Add Event</button>
            </form>
          </div>
        )}

        <div className="events-list">
          <h2>Event List</h2>
          <table className="event-table">
            <thead>
              <tr>
                <th>Event Name</th>
                <th>Event Location</th>
                <th>Event Date</th>
                <th>Ticket Price</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {Array.isArray(events) && events.length > 0 ? (
                events.map((event) => (
                  event && event._id ? (
                    <tr key={event._id}>
                      <td>{event?.eventName || "N/A"}</td>
                      <td>{event?.eventLocation || "N/A"}</td>
                      <td>{event?.eventDate ? new Date(event?.eventDate).toLocaleDateString() : "N/A"}</td>
                      <td>${event?.ratePerPerson || "N/A"}</td>
                      <td className="actions">
                        <button className="edit-btn" onClick={() => handleEdit(event)}>
                          Edit
                        </button>
                        <button className="delete-btn" onClick={() => handleDelete(event._id)}>
                          Delete
                        </button>
                      </td>
                    </tr>
                  ) : null
                ))
              ) : (
                <tr>
                  <td colSpan="5">No events found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {editingEvent && (
          <div className="form-container">
            <h3>Edit Event</h3>
            <form className="event-form" onSubmit={(e) => { e.preventDefault(); handleUpdate(editingEvent._id); }}>
              <input
                type="text"
                value={updatedEvent.eventName}
                onChange={(e) =>
                  setUpdatedEvent({ ...updatedEvent, eventName: e.target.value })
                }
                required
              />
              <input
                type="text"
                value={updatedEvent.eventLocation}
                onChange={(e) =>
                  setUpdatedEvent({ ...updatedEvent, eventLocation: e.target.value })
                }
                required
              />
              <input
                type="date"
                value={updatedEvent.eventDate}
                onChange={(e) =>
                  setUpdatedEvent({ ...updatedEvent, eventDate: e.target.value })
                }
                required
              />
              <input
                type="number"
                value={updatedEvent.ratePerPerson}
                onChange={(e) =>
                  setUpdatedEvent({ ...updatedEvent, ratePerPerson: e.target.value })
                }
                required
              />
              <button type="submit">Save Changes</button>
              <button type="button" onClick={() => setEditingEvent(null)}>
                Cancel
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;