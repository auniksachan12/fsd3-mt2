import Registration from "../models/Registration.js";
import Event from "../models/Event.js";

export const registerStudent = async (req, res) => {
  try {
    const {
      studentName,
      rollNumber,
      email,
      department,
      eventId,
    } = req.body;

    if (
      !studentName ||
      !rollNumber ||
      !email ||
      !department ||
      !eventId
    ) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const event = await Event.findById(eventId);

    if (!event) {
      return res.status(404).json({
        message: "Selected event does not exist",
      });
    }

    const existing = await Registration.findOne({
      rollNumber,
      eventId,
    });

    if (existing) {
      return res.status(409).json({
        message: "Student already registered for this event",
      });
    }

    const count = await Registration.countDocuments({ eventId });

    if (count >= event.maxParticipants) {
      return res.status(400).json({
        message: "Event registration is full",
      });
    }

    const registration = await Registration.create({
      studentName,
      rollNumber,
      email,
      department,
      eventId,
    });

    res.status(201).json({
      message: "Registration successful",
      registration,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "Student already registered for this event",
      });
    }

    res.status(400).json({ message: error.message });
  }
};

export const getRegistrations = async (req, res) => {
  try {
    const registrations = await Registration.find()
      .populate("eventId")
      .sort({ createdAt: -1 });

    res.json(registrations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};