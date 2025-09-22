// dashboard.js
import express from "express";
import { pool } from "../db.js";
import { authenticateJWT } from "../middleware/auth.js";

const router = express.Router();

// Project progress
router.get("/project/:id", authenticateJWT, async (req, res) => {
  try {
    const tasks = await pool.query(
      "SELECT status, COUNT(*) FROM tasks t JOIN user_stories us ON t.user_story_id=us.id JOIN sprints s ON us.sprint_id=s.id WHERE s.project_id=$1 GROUP BY status",
      [req.params.id]
    );
    res.json(tasks.rows);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

export default router;
