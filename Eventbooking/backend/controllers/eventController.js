const Event = require('../models/Event');

const getAllEvents = async (req, res) => {
    try {
        const events = await Event.find();
        res.status(200).json(events);
    } catch (err) {
        res.status(500).json({ message: 'Error fetching events' });
    }
};

const createEvent = async (req, res) => {
    const { eventName, eventLocation, eventDate, ticketsAvailable, ratePerPerson } = req.body;
    const newEvent = new Event({ eventName, eventLocation, eventDate, ticketsAvailable, ratePerPerson });

    try {
        const response = await newEvent.save();
        res.status(201).json(response);  
      } catch (err) {
        console.error('Error creating event:', err.message);  
        res.status(500).json({ message: 'Error creating event', error: err.message });
      }
      
};


const deleteEvent = async (req, res) => {
    const { id } = req.params;

    try {
        await Event.findByIdAndDelete(id);
        res.status(200).json({ message: 'Event deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: 'Error deleting event' });
    }
};

module.exports = { getAllEvents, createEvent, deleteEvent };
