const express = require("express");
const router = express.Router();
const db = require("../config/db");

// REGISTER FOR EVENT
router.post("/", (req, res) => {
  const { user_id, event_id } = req.body;

  // Check if already registered
  db.query(
    "SELECT * FROM registrations WHERE user_id = ? AND event_id = ?",
    [user_id, event_id],
    (err, result) => {
      if (err) return res.status(500).json(err);

      if (result.length > 0) {
        return res.json({ message: "Already registered for this event" });
      }

      // Insert registration
      db.query(
        "INSERT INTO registrations (user_id, event_id) VALUES (?, ?)",
        [user_id, event_id],
        (err, result) => {
          if (err) return res.status(500).json(err);
          res.json({ message: "Event Registration Successful" });
        }
      );
    }
  );
});

// GET REGISTERED EVENTS FOR A USER
router.get("/", (req, res) => {
  db.query(
    `SELECT users.name, events.title 
     FROM registrations
     JOIN users ON registrations.user_id = users.id
     JOIN events ON registrations.event_id = events.id`,
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json(result);
    }
  );
});


module.exports = router;