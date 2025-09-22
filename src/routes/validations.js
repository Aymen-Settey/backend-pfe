// validations.js
import express from "express";
import { pool } from "../db.js";
import { authenticateJWT } from "../middleware/auth.js";
import { authorizeRoles } from "../middleware/roles.js";

const router = express.Router();

// Validate task (encadrants only)
router.post("/", authenticateJWT, authorizeRoles("ENCADRANT_ENTREPRISE","ENCADRANT_UNIV"), async (req, res) => {
  const { taskId, status, meetingId } = req.body;
  try {
    const result = await pool.query(
      "INSERT INTO validations(task_id, validated_by, status, date, meeting_id) VALUES($1,$2,$3,NOW(),$4) RETURNING *",
      [taskId, req.user.id, status, meetingId]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

export default router;
