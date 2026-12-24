import mongoose from "mongoose";
import Event from "../models/Event.js";
import Registration from "../models/Registration.js";

export const createRegistration = async (req, res) => {
  try {
    const { studentName, rollNumber, email, department, eventId } = req.body;

    if (!studentName || !rollNumber || !email || !department || !eventId) {
      return res.status(400).json({ message: "All registration fields are required" });
    }
    if (!mongoose.isValidObjectId(eventId)) {
      return res.status(400).json({ message: "Invalid event ID" });
    }

    const event = await Event.findById(eventId);
    if (!event) return res.status(404).json({ message: "Selected event does not exist" });

    const alreadyRegistered = await Registration.findOne({ rollNumber, eventId });
    if (alreadyRegistered) {
      return res.status(409).json({ message: "Student is already registered for this event" });
    }

    const count = await Registration.countDocuments({ eventId });
    if (count >= event.maxParticipants) {
      return res.status(400).json({ message: "Event has reached maximum participants" });
    }

    const registration = await Registration.create({
      studentName, rollNumber, email, department, eventId
    });
    res.status(201).json({ message: "Registration successful", registration });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: "Student is already registered for this event" });
    }
    res.status(400).json({ message: error.message });
  }
};

export const getRegistrations = async (req, res) => {
  try {
    const registrations = await Registration.find()
      .populate("eventId", "title category venue eventDate")
      .sort({ createdAt: -1 });
    res.json(registrations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
