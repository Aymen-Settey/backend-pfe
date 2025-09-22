import express from "express";
import dotenv from "dotenv";
dotenv.config();
import authRoutes from "./routes/auth.js";
import projectsRoutes from "./routes/projects.js";
import sprintsRoutes from "./routes/sprints.js";
import userStoriesRoutes from "./routes/userStories.js";
import tasksRoutes from "./routes/tasks.js";
import validationsRoutes from "./routes/validations.js";
import meetingsRoutes from "./routes/meetings.js";
import reportsRoutes from "./routes/reports.js";
import dashboardRoutes from "./routes/dashboard.js";

const app = express();
app.use(express.json());

app.use("/auth", authRoutes);
app.use("/projects", projectsRoutes);
app.use("/sprints", sprintsRoutes);
app.use("/user-stories", userStoriesRoutes);
app.use("/tasks", tasksRoutes);
app.use("/validations", validationsRoutes);
app.use("/meetings", meetingsRoutes);
app.use("/reports", reportsRoutes);
app.use("/dashboard", dashboardRoutes);

app.get("/", (req, res) => res.send("PFE Backend API running"));
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server listening on ${PORT}`));
