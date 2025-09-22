// tasks.js
import express from "express";
import { pool } from "../db.js";
import { authenticateJWT } from "../middleware/auth.js";
import { authorizeRoles } from "../middleware/roles.js";

const router = express.Router();

// Create task
router.post("/", authenticateJWT, authorizeRoles("STUDENT"), async (req, res) => {
  const { title, userStoryId } = req.body;
  try {
    const result = await pool.query(
      "INSERT INTO tasks(title, status, user_story_id) VALUES($1,$2,$3) RETURNING *",
      [title, "ToDo", userStoryId]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Update task status
router.patch("/:id/status", authenticateJWT, authorizeRoles("STUDENT"), async (req, res) => {
  const { status } = req.body;
  try {
    await pool.query(
      "INSERT INTO task_history(task_id, new_status, changed_at) VALUES($1,$2,NOW())",
      [req.params.id, status]
    );
    const result = await pool.query(
      "UPDATE tasks SET status=$1 WHERE id=$2 RETURNING *",
      [status, req.params.id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

export default router;
