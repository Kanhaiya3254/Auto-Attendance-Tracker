const express = require("express");
const router = express.Router();
const db = require("../config/db");
const jwt = require("jsonwebtoken");

// ✅ MARK ATTENDANCE
router.post("/mark", (req, res) => {
  const { lectureId } = req.body;

  const token = req.headers.authorization;

  if (!token) {
    return res.status(401).json({ message: "No token ❌" });
  }

  try {
    const decoded = jwt.verify(token.split(" ")[1], "secretkey123");

    const studentId = decoded.id;

    const query =
      "INSERT INTO attendance (student_id, lecture_id) VALUES (?, ?)";

    db.query(query, [studentId, lectureId], (err, result) => {
      if (err) {
        console.log("DB ERROR:", err);
        return res.status(500).json({
          message: "Already marked or DB error ❌",
        });
      }

      res.json({ message: "Attendance Marked ✅" });
    });
  } catch (err) {
    return res.status(401).json({ message: "Invalid token ❌" });
  }
});

// ✅ GET MY ATTENDANCE
router.get("/my", (req, res) => {
  const userId = req.query.userId;

  console.log("USER ID:", userId);

  const query =
    "SELECT lecture_id, created_at FROM attendance WHERE student_id = ? ORDER BY created_at DESC";

  db.query(query, [userId], (err, result) => {
    if (err) {
      console.log("DB ERROR:", err);
      return res.status(500).json({ message: "DB Error ❌" });
    }

    console.log("DATA:", result);

    res.json(result);
  });
});

module.exports = router;