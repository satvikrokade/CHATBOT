const express = require("express");
const mysql = require("mysql");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json()); 

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "root", 
  database: "Land_Records",
});

db.connect((err) => {
  if (err) {
    console.error("Database connection failed:", err);
  } else {
    console.log("✅ Connected to MySQL database");
  }
});

app.get("/api/land-records", (req, res) => {
  db.query("SELECT * FROM Land_Parcels", (err, result) => {
    if (err) {
      res.status(500).send(err);
    } else {
      res.json(result);
    }
  });
});


app.post("/api/add-land", (req, res) => {
  const { Survey_Number, Area, Location, Land_Type, Owner_ID } = req.body;
  const sql = "INSERT INTO Land_Parcels (Survey_Number, Area, Location, Land_Type, Owner_ID) VALUES (?, ?, ?, ?, ?)";
  
  db.query(sql, [Survey_Number, Area, Location, Land_Type, Owner_ID], (err, result) => {
    if (err) {
      res.status(500).json({ error: err });
    } else {
      res.json({ message: "Land record added successfully!", id: result.insertId });
    }
  });
});

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
