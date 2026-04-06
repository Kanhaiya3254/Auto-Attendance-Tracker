const db = require("../config/db");

// ✅ MARK ATTENDANCE
exports.markAttendance = (req, res) => {
  const userId = req.user.id;
  const { lectureId } = req.body;

  if (!lectureId) {
    return res.status(400).json({
      message: "Lecture ID required ❌",
    });
  }

  const query =
    "INSERT INTO attendance (user_id, lecture_id, status) VALUES (?, ?, ?)";

  db.query(query, [userId, lectureId, "Present"], (err, result) => {
    if (err) {
      console.error("DB ERROR:", err);
      return res.status(500).json({
        message: "Database error ❌",
      });
    }

    res.json({
      message: "Attendance marked successfully ✅",
    });
  });
};

// ✅ GET ALL
exports.getAttendance = (req, res) => {
  db.query("SELECT * FROM attendance", (err, result) => {
    if (err) {
      console.error("DB ERROR:", err);
      return res.status(500).json({
        message: "Database error ❌",
      });
    }

    res.json(result);
  });
};