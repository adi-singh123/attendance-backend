import Attendance from "../models/attendance.model.js";

export const markAttendance = async (req, res) => {
  try {
    const userId = req.user.id;

    const today = new Date().toISOString().split("T")[0]; // YYYY-MM-DD

    const attendance = await Attendance.create({
      userId,
      date: today,
    });

    res.status(201).json({
      message: "Attendance marked successfully",
      attendance,
    });
  } catch (error) {
    // Duplicate attendance error
    if (error.code === 11000) {
      return res.status(409).json({
        message: "Attendance already marked for today",
      });
    }

    res.status(500).json({
      message: "Failed to mark attendance",
    });
  }
};

export const getMyAttendance = async (req, res) => {
  try {
    const userId = req.user.id;

    const records = await Attendance.find({ userId }).sort({ date: -1 });

    res.json(records);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch attendance",
    });
  }
};
