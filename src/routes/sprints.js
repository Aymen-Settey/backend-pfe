// sprints.js
import express from "express";
import { pool } from "../db.js";
import { authenticateJWT } from "../middleware/auth.js";
import { authorizeRoles } from "../middleware/roles.js";

const router = express.Router();

// Create sprint
router.post("/", authenticateJWT, authorizeRoles("STUDENT"), async (req, res) => {
  const { name, startDate, endDate, projectId } = req.body;
  try {
    const result = await pool.query(
      "INSERT INTO sprints(name, start_date, end_date, project_id) VALUES($1,$2,$3,$4) RETURNING *",
      [name, startDate, endDate, projectId]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

export default router;
