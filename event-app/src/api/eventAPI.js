import axios from 'axios';

const API_URL = 'http://localhost:5000/api/events'; 


export const fetchEvents = async () => {
  try {
    const response = await axios.get(API_URL);
    return response.data;
  } catch (error) {
    console.error("Error fetching events:", error);
    return [];
  }
};


export const deleteEvent = async (eventId) => {
  try {
    const response = await axios.delete(`${API_URL}/${eventId}`);
    return response.data;
  } catch (error) {
    console.error("Error deleting event:", error);
  }
};


export const updateEvent = async (eventId, updatedEvent) => {
  try {
    const response = await axios.put(`${API_URL}/${eventId}`, updatedEvent);
    return response.data;
  } catch (error) {
    console.error("Error updating event:", error);
  }
};


export const createEvent = async (newEvent) => {
    try {
        const response = await axios.post('http://localhost:5000/api/events', newEvent);
        if (response.status === 201) {
          console.log('Event added:', response.data);
        }
      } catch (error) {
        console.error('Error adding event:', error.response || error.message);
        alert('There was an error adding the event. Please try again.');
      }
      
  };
  
