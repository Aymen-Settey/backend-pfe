// meetings.js
import express from "express";
import { pool } from "../db.js";
import { authenticateJWT } from "../middleware/auth.js";
import { authorizeRoles } from "../middleware/roles.js";

const router = express.Router();

// Plan meeting
router.post("/", authenticateJWT, authorizeRoles("STUDENT"), async (req, res) => {
  const { date, agenda } = req.body;
  try {
    const result = await pool.query(
      "INSERT INTO meetings(date, agenda) VALUES($1,$2) RETURNING *",
      [date, agenda]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Validate meeting content (encadrant univ only)
router.patch("/:id/validate", authenticateJWT, authorizeRoles("ENCADRANT_UNIV"), async (req, res) => {
  try {
    const result = await pool.query(
      "UPDATE meetings SET validated_by_univ=$1 WHERE id=$2 RETURNING *",
      [req.user.id, req.params.id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

export default router;
