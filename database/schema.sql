CREATE TABLE IF NOT EXISTS projects (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  project_type TEXT NOT NULL,
  description TEXT NOT NULL,
  image_class TEXT NOT NULL CHECK (
    image_class IN ('image-one', 'image-two', 'image-three', 'image-four')
  ),
  display_order INTEGER NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS contact_messages (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(254) NOT NULL,
  interest VARCHAR(20) NOT NULL CHECK (
    interest IN ('project', 'job', 'collaboration', 'question')
  ),
  contact_method VARCHAR(10) NOT NULL CHECK (
    contact_method IN ('email', 'video')
  ),
  message VARCHAR(3000) NOT NULL DEFAULT '',
  consent BOOLEAN NOT NULL CHECK (consent = TRUE),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO projects (id, title, project_type, description, image_class, display_order)
VALUES
  ('01', 'Interactive RPG', 'Aug—Dec 2025 · C++ · SFML', 'Built a custom 2D game engine with a game loop, ray-casting, modular physics, collision detection, camera tracking, and state-driven movement.', 'image-one', 1),
  ('02', 'Twitter-Style Social Platform', 'Jan—Apr 2025 · Java · Spring Boot · Docker · AWS', 'Developed and deployed a full-stack social platform with posting, engagement, user relationships, and profile management.', 'image-two', 2),
  ('03', 'Client-Server Chat Application', 'Apr 2025 · Python · Networking', 'Collaborated on a multi-client chat application with persistent message history indexing and regex-based search.', 'image-three', 3),
  ('04', '501 Robotics Project', 'Sep 2021—May 2022 · Python · CAD · Robotics', 'Designed and built a competition robot that achieved 90% accuracy in object pickup and target striking.', 'image-four', 4)
ON CONFLICT (id) DO UPDATE SET
  title = EXCLUDED.title,
  project_type = EXCLUDED.project_type,
  description = EXCLUDED.description,
  image_class = EXCLUDED.image_class,
  display_order = EXCLUDED.display_order;
