-- ==========================
-- USERS
-- ==========================
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(30) NOT NULL CHECK (role IN ('STUDENT', 'ENCADRANT_ENTREPRISE', 'ENCADRANT_UNIV'))
);

-- ==========================
-- PROJECTS
-- ==========================
CREATE TABLE projects (
    id SERIAL PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT NOW(),
    student_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE
);

-- ==========================
-- SPRINTS
-- ==========================
CREATE TABLE sprints (
    id SERIAL PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    start_date DATE,
    end_date DATE,
    project_id INT NOT NULL REFERENCES projects(id) ON DELETE CASCADE
);

-- ==========================
-- USER STORIES
-- ==========================
CREATE TABLE user_stories (
    id SERIAL PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    sprint_id INT NOT NULL REFERENCES sprints(id) ON DELETE CASCADE
);

-- ==========================
-- TASKS
-- ==========================
CREATE TABLE tasks (
    id SERIAL PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'ToDo'
        CHECK (status IN ('ToDo', 'InProgress', 'Standby', 'Done')),
    user_story_id INT NOT NULL REFERENCES user_stories(id) ON DELETE CASCADE
);

-- ==========================
-- TASK HISTORY
-- ==========================
CREATE TABLE task_history (
    id SERIAL PRIMARY KEY,
    task_id INT NOT NULL REFERENCES tasks(id) ON DELETE CASCADE,
    new_status VARCHAR(20) NOT NULL
        CHECK (new_status IN ('ToDo', 'InProgress', 'Standby', 'Done')),
    changed_at TIMESTAMP DEFAULT NOW()
);

-- ==========================
-- MEETINGS
-- ==========================
CREATE TABLE meetings (
    id SERIAL PRIMARY KEY,
    date TIMESTAMP NOT NULL,
    agenda TEXT,
    minutes TEXT,
    validated_by_univ INT REFERENCES users(id) ON DELETE SET NULL
);

-- ==========================
-- VALIDATIONS
-- ==========================
CREATE TABLE validations (
    id SERIAL PRIMARY KEY,
    task_id INT NOT NULL REFERENCES tasks(id) ON DELETE CASCADE,
    validated_by INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    status BOOLEAN NOT NULL,  -- TRUE = validé, FALSE = invalidé
    date TIMESTAMP DEFAULT NOW(),
    meeting_id INT REFERENCES meetings(id) ON DELETE SET NULL
);

-- ==========================
-- REPORT VERSIONS
-- ==========================
CREATE TABLE report_versions (
    id SERIAL PRIMARY KEY,
    project_id INT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    version VARCHAR(50) NOT NULL,
    file_url TEXT NOT NULL,
    notes TEXT,
    uploaded_at TIMESTAMP DEFAULT NOW()
);

-- ==========================
-- RELATIONS: LINK MEETING TO TASK / USER STORY / REPORT
-- (Flexible many-to-many if needed)
-- ==========================
CREATE TABLE meeting_links (
    id SERIAL PRIMARY KEY,
    meeting_id INT NOT NULL REFERENCES meetings(id) ON DELETE CASCADE,
    task_id INT REFERENCES tasks(id) ON DELETE CASCADE,
    user_story_id INT REFERENCES user_stories(id) ON DELETE CASCADE,
    report_id INT REFERENCES report_versions(id) ON DELETE CASCADE
);
