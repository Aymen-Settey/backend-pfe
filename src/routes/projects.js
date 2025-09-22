// projects.js
import express from "express";
import { pool } from "../db.js";
import { authenticateJWT } from "../middleware/auth.js";
import { authorizeRoles } from "../middleware/roles.js";

const router = express.Router();

// Create project (student only)
router.post("/", authenticateJWT, authorizeRoles("STUDENT"), async (req, res) => {
  const { title, description } = req.body;
  try {
    const result = await pool.query(
      "INSERT INTO projects(title, description, student_id) VALUES($1,$2,$3) RETURNING *",
      [title, description, req.user.id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get project by ID
router.get("/:id", authenticateJWT, async (req, res) => {
  const result = await pool.query("SELECT * FROM projects WHERE id=$1", [req.params.id]);
  res.json(result.rows[0]);
});

export default router;
