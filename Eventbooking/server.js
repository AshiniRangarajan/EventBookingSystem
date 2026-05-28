const dotenv = require('dotenv');
const express = require("express");
const cors = require("cors");
const connectDB = require("./backend/configs/db");

const authRoutes = require("./backend/routes/authRoutes");
const eventRoutes = require("./backend/routes/eventRoutes");


dotenv.config();

const app = express();


connectDB();


app.use(cors());
app.use(express.json());  

app.use('/api/auth', authRoutes);
app.use('/api/events', eventRoutes);
app.post('/api/events', async (req, res) => {
    try {
      const newEvent = new Event(req.body);
      await newEvent.save();
      res.status(201).json(newEvent); 
    } catch (error) {
      console.error("Error saving event:", error);
      res.status(500).json({ error: "Internal Server Error" }); 
    }
  });
  
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
