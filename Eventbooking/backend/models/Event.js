const mongoose = require("mongoose");

const eventSchema = mongoose.Schema(
    {
        eventName: { type: String, required: true },
        eventLocation: { type: String, required: true },
        eventDate: { type: Date, required: true },
        ticketsAvailable: { type: Number, required: true },
        ratePerPerson: { type: Number, required: true },
    },
    { timestamps: true }
);

const Event = mongoose.model("Event", eventSchema);

module.exports = Event;
