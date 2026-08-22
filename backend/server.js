const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log("MongoDB connected successfully!");
    })
    .catch((error) => {
        console.log("MongoDB connection error:", error.message);
    });

// Event Schema
const eventSchema = new mongoose.Schema({
    name: String,
    date: String,
    location: String,
    description: String
});

// Event Model
const Event = mongoose.model("Event", eventSchema);

// Home route
app.get("/", (req, res) => {
    res.send("Event Management System Backend is Running!");
});

// Get all events
app.get("/api/events", async (req, res) => {
    try {
        const events = await Event.find();
        res.json(events);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Add event
app.post("/api/events", async (req, res) => {
    try {
        const newEvent = new Event(req.body);
        const savedEvent = await newEvent.save();

        res.status(201).json({
            message: "Event added successfully!",
            event: savedEvent
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Delete event
app.delete("/api/events/:id", async (req, res) => {
    try {
        await Event.findByIdAndDelete(req.params.id);

        res.json({
            message: "Event deleted successfully!"
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Start server
const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});