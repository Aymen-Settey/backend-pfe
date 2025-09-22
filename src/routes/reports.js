// reports.js
import express from "express";
import { pool } from "../db.js";
import { authenticateJWT } from "../middleware/auth.js";
import { authorizeRoles } from "../middleware/roles.js";

const router = express.Router();

// Upload report version
router.post("/", authenticateJWT, authorizeRoles("STUDENT"), async (req, res) => {
  const { projectId, version, fileUrl, notes } = req.body;
  try {
    const result = await pool.query(
      "INSERT INTO report_versions(project_id, version, file_url, notes, uploaded_at) VALUES($1,$2,$3,$4,NOW()) RETURNING *",
      [projectId, version, fileUrl, notes]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

export default router;
