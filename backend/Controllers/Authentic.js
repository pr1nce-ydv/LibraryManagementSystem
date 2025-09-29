// backend/controllers/auth.controller.js
const { connection } = require("../database/Mysqldb");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
// const { JWT_SECRET } = require("../Middleware/configer.env");
// Admin Register
const JWT_SECRET = process.env.JWT_SECRET;
 // Use a strong secret key in production

//  console.log("JWT_SECRET:", JWT_SECRET);

 
// Admin Register (Updated)
exports.register = async (req, res) => {
  try {
    const { username, password, email } = req.body;
    console.log(req.body);

    // Helper function to wrap connection.query in a promise
    const queryAsync = (sql, params) =>
      new Promise((resolve, reject) => {
        connection.query(sql, params, (err, results) => {
          if (err) reject(err);
          else resolve(results);
        });
      });

    // Check if email already exists
    const results = await queryAsync("SELECT * FROM admins WHERE email = ?", [email]);
    if (results.length > 0) {
      return res.status(400).json({ message: "Email already exists" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    console.log("hashedPassword:", hashedPassword);

    // Insert into DB
    await queryAsync(
      "INSERT INTO admins (username, email, password) VALUES (?, ?, ?)",
      [username, email, hashedPassword]
    );

    console.log("JWT_SECRET inside login:", JWT_SECRET);
    res.status(201).json({ message: "Admin registered successfully" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};


// Admin Login
exports.login = (req, res) => {
  const { email, password } = req.body;

  const checkUserQuery = "SELECT * FROM admins WHERE email = ?";
  connection.query(checkUserQuery, [email], async (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Server error" });
    }
    if (results.length === 0) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const admin = results[0];

    // password check
    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }
    console.log("login-JWT_SECRET VALUE:", JWT_SECRET);

    // JWT token generate
    const token = jwt.sign(
      { id: admin.id, email: admin.email },
      JWT_SECRET,                           
      { expiresIn: "1h" }                  
    );

    res.json({
      message: "Login successful",
      token: token,
      username: admin.username
    });
  });
};