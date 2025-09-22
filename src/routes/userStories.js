// userStories.js
import express from "express";
import { pool } from "../db.js";
import { authenticateJWT } from "../middleware/auth.js";
import { authorizeRoles } from "../middleware/roles.js";

const router = express.Router();

// Create user story
router.post("/", authenticateJWT, authorizeRoles("STUDENT"), async (req, res) => {
  const { title, description, sprintId } = req.body;
  try {
    const result = await pool.query(
      "INSERT INTO user_stories(title, description, sprint_id) VALUES($1,$2,$3) RETURNING *",
      [title, description, sprintId]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

export default router;
