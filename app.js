const express = require("express");
const bodyParser = require("body-parser");
const bcrypt = require("bcrypt");
const mysql = require("mysql2");
const app = express();

// Setup
app.set("view engine", "ejs");
app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.static("public"));

// Connect sa MySQL
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "bz_parking"
});

db.connect((err) => {
  if (err) throw err;
  console.log("Connected to MySQL!");
});

// Route sa registration form
app.get("/register", (req, res) => {
  res.render("register");
});

// Handle form submission
app.post("/register", async (req, res) => {
  const { username, password } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);

  const sql = "INSERT INTO users (username, password) VALUES (?, ?)";
  db.query(sql, [username, hashedPassword], (err, result) => {
    if (err) throw err;
    res.send("Registered successfully!");
  });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
