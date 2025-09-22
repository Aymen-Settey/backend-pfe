-- ===== USERS =====
-- Passwords are just "123456" (bcrypt hash to be replaced in app)
INSERT INTO users (name, email, password, role) VALUES
  ('Student One', 'student1@pfe.com', '$2a$10$7q7NCKwOv6ZOnV.m5ZP2Oun0f4dF5oH7CZoYQkC9w1blfs82bdlsO', 'STUDENT'),
  ('Encadrant Entreprise', 'ent@pfe.com', '$2a$10$7q7NCKwOv6ZOnV.m5ZP2Oun0f4dF5oH7CZoYQkC9w1blfs82bdlsO', 'ENCADRANT_ENTREPRISE'),
  ('Encadrant Univ', 'univ@pfe.com', '$2a$10$7q7NCKwOv6ZOnV.m5ZP2Oun0f4dF5oH7CZoYQkC9w1blfs82bdlsO', 'ENCADRANT_UNIV');

-- ===== PROJECT =====
INSERT INTO projects (title, description, student_id) VALUES
  ('PFE Jira-like System', 'Backend API for PFE tracking with sprints, tasks, meetings.', 1);

-- ===== SPRINTS =====
INSERT INTO sprints (name, start_date, end_date, project_id) VALUES
  ('Sprint 1', '2025-09-01', '2025-09-15', 1),
  ('Sprint 2', '2025-09-16', '2025-09-30', 1);

-- ===== USER STORIES =====
INSERT INTO user_stories (title, description, sprint_id) VALUES
  ('As a student, I can create sprints', 'Student manages project planning', 1),
  ('As an encadrant, I can validate tasks', 'Encadrant reviews student progress', 1);

-- ===== TASKS =====
INSERT INTO tasks (title, status, user_story_id) VALUES
  ('Setup project structure', 'Done', 1),
  ('Implement authentication', 'InProgress', 1),
  ('Create validation workflow', 'ToDo', 2);

-- ===== TASK HISTORY =====
INSERT INTO task_history (task_id, new_status) VALUES
  (1, 'ToDo'),
  (1, 'InProgress'),
  (1, 'Done'),
  (2, 'ToDo'),
  (2, 'InProgress');

-- ===== MEETINGS =====
INSERT INTO meetings (date, agenda, minutes) VALUES
  ('2025-09-05 10:00:00', 'Kick-off meeting', 'Discussed requirements'),
  ('2025-09-12 15:00:00', 'Sprint 1 review', 'Reviewed tasks and blockers');

-- ===== VALIDATIONS =====
INSERT INTO validations (task_id, validated_by, status, meeting_id) VALUES
  (1, 2, TRUE, 1),   -- Encadrant Entreprise validates task 1
  (1, 3, TRUE, 1);   -- Encadrant Univ validates task 1

-- ===== REPORT VERSIONS =====
INSERT INTO report_versions (project_id, version, file_url, notes) VALUES
  (1, 'v1.0', 'http://fileserver/report-v1.pdf', 'First draft'),
  (1, 'v1.1', 'http://fileserver/report-v1.1.pdf', 'Updated intro');

-- ===== MEETING LINKS =====
INSERT INTO meeting_links (meeting_id, task_id) VALUES
  (2, 2);  -- Sprint 1 review links to task 2
