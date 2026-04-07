const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const bcrypt = require("bcrypt");

const app = express();
app.use(cors());
app.use(express.json());

// MySQL connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",  // your password
  database: "craftstudio",
});

db.connect((err) => {
  if (err) console.log("❌ DB Error:", err);
  else {
    console.log("✅ MySQL Connected!");
    
    // Create bookings table if it doesn't exist
    db.query(`
      CREATE TABLE IF NOT EXISTS bookings (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL,
        date DATE NOT NULL,
        time TIME NOT NULL,
        duration VARCHAR(50),
        notes TEXT,
        creatorId INT,
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `, (err) => {
      if (err) console.log("❌ Table creation error:", err);
      else console.log("✅ Bookings table ready");
    });
  }
});

// REGISTER
app.post("/register", async (req, res) => {
  const { name, email, password } = req.body;
  const hashed = await bcrypt.hash(password, 10);
  db.query(
    "INSERT INTO users (name,email,password) VALUES (?,?,?)",
    [name, email, hashed],
    (err, result) => {
      if (err) return res.status(500).send("Registration Failed");
      res.send("✅ Registered");
    }
  );
});

// LOGIN
app.post("/login", (req, res) => {
  const { email, password } = req.body;
  db.query("SELECT * FROM users WHERE email=?", [email], async (err, results) => {
    if (err) return res.status(500).send("DB Error");
    if (!results.length) return res.status(400).send("User not found");
    const match = await bcrypt.compare(password, results[0].password);
    if (!match) return res.status(400).send("Wrong Password");
    res.json({ id: results[0].id, name: results[0].name });
  });
});

// CREATORS DATA
const creators = [
  { id: 1, name: "Shashi", role: "Dancer & Video Creator", image: "https://i.pravatar.cc/150?img=1" },
  { id: 2, name: "Jayaram", role: "Videographer", image: "https://i.pravatar.cc/150?img=2" },
  { id: 3, name: "Pavansai", role: "Photographer", image: "https://i.pravatar.cc/150?img=3" },
  { id: 4, name: "Dave", role: "Videographer", image: "https://i.pravatar.cc/150?img=4" },
  { id: 5, name: "Eve", role: "Model", image: "https://i.pravatar.cc/150?img=5" },
  { id: 6, name: "Frank", role: "Photographer", image: "https://i.pravatar.cc/150?img=6" },
  { id: 7, name: "Grace", role: "Dancer", image: "https://i.pravatar.cc/150?img=7" },
  { id: 8, name: "Heidi", role: "Videographer", image: "https://i.pravatar.cc/150?img=8" },
  { id: 9, name: "Ivan", role: "Model", image: "https://i.pravatar.cc/150?img=9" },
  { id: 10, name: "Judy", role: "Photographer", image: "https://i.pravatar.cc/150?img=10" },
];

app.get("/creators", (req, res) => res.json(creators));
app.get("/creator/:id", (req, res) => {
  const c = creators.find(c => c.id === parseInt(req.params.id));
  if (!c) return res.status(404).send("Not found");
  res.json(c);
});

// BOOKINGS
app.post("/bookings", (req, res) => {
  const { name, email, date, time, duration, notes, creatorId } = req.body;
  
  if (!name || !email || !date || !time) {
    return res.status(400).json({ error: "Missing required fields" });
  }
  
  // Store booking in database or memory for now
  db.query(
    "INSERT INTO bookings (name, email, date, time, duration, notes, creatorId) VALUES (?, ?, ?, ?, ?, ?, ?)",
    [name, email, date, time, duration, notes, creatorId],
    (err, result) => {
      if (err) {
        console.log("Booking Error:", err);
        return res.status(500).json({ error: "Failed to create booking" });
      }
      res.json({ success: true, bookingId: result.insertId });
    }
  );
});

app.listen(5000, () => console.log("🚀 Backend running on http://localhost:5000"));



