const db = require("../config/db");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

exports.login = (req, res) => {
  const { email, password } = req.body;

  console.log("EMAIL:", email);
  console.log("PASSWORD:", password);

  // ❌ अब direct password match नहीं करेंगे
  const query = "SELECT * FROM users WHERE email = ?";

  db.query(query, [email], async (err, result) => {
    if (err) {
      console.log("DB ERROR:", err);
      return res.status(500).json({
        message: "Database error ❌",
      });
    }

    if (result.length === 0) {
      return res.status(401).json({
        message: "User not found ❌",
      });
    }

    const user = result[0];

    console.log("USER FROM DB:", user);

    // ✅ bcrypt compare
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid password ❌",
      });
    }

    // ✅ token generate
    const token = jwt.sign(
      {
        id: user.id,
        role: user.role,
      },
      "secretkey123",
      { expiresIn: "1d" }
    );

    res.json({
      message: "Login Successful ✅",
      token,
      user: {
        id: user.id,
        role: user.role,
      },
    });
  });
};