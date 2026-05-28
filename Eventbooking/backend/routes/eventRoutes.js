const express = require('express');
const router = express.Router();
const EventController = require('../controllers/eventController');

router.get('/', EventController.getAllEvents);  
router.post('/', EventController.createEvent);  
router.delete('/:id', EventController.deleteEvent);  

module.exports = router;
