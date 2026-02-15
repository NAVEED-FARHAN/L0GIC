-- Test user (password: "test123")
INSERT INTO users (id, username, email, password_hash) VALUES 
('11111111-1111-1111-1111-111111111111', 'testuser', 'test@example.com', '$2b$10$X5qV9QJG6lZKv.Lg8kxCYue8i8Qz7E.Ld9l.PZkK8K9L7R8S9T0U1');

-- Sample attempt
INSERT INTO attempts (user_id, game_slug, answer_submitted, is_correct) VALUES
('11111111-1111-1111-1111-111111111111', 'two-guards', 'Which path would the other guard say?', true);
