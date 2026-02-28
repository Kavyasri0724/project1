const express = require("express");
const router = express.Router();
const db = require("../config/db");

// CREATE EVENT
router.post("/", (req, res) => {
  const { title, description, date, venue, category } = req.body;

  db.query(
    "INSERT INTO events (title, description, date, venue, category) VALUES (?, ?, ?, ?, ?)",
    [title, description, date, venue, category],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Event Created Successfully" });
    }
  );
});

// GET ALL EVENTS
router.get("/", (req, res) => {
  db.query("SELECT * FROM events", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

module.exports = router;