CREATE DATABASE IF NOT EXISTS away_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE away_db;

CREATE TABLE IF NOT EXISTS admins (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(160) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('super_admin', 'admin') NOT NULL DEFAULT 'admin',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(120) NOT NULL,
  email VARCHAR(160) NOT NULL UNIQUE,
  country VARCHAR(80) NULL,
  preferred_platform VARCHAR(80) NOT NULL DEFAULT 'PC',
  wants_news TINYINT(1) NOT NULL DEFAULT 1,
  wants_early_access TINYINT(1) NOT NULL DEFAULT 0,
  wants_to_donate TINYINT(1) NOT NULL DEFAULT 0,
  status ENUM('active', 'inactive') NOT NULL DEFAULT 'active',
  notes TEXT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS messages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NULL,
  admin_id INT NULL,
  subject VARCHAR(180) NOT NULL,
  body TEXT NOT NULL,
  message_type ENUM('individual', 'bulk') NOT NULL DEFAULT 'individual',
  audience ENUM(
    'single_user',
    'all_users',
    'newsletter_subscribers',
    'early_access_interested'
  ) NOT NULL DEFAULT 'single_user',
  recipient_count INT NOT NULL DEFAULT 1,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_messages_user
    FOREIGN KEY (user_id) REFERENCES users(id)
    ON DELETE SET NULL,
  CONSTRAINT fk_messages_admin
    FOREIGN KEY (admin_id) REFERENCES admins(id)
    ON DELETE SET NULL
);

INSERT INTO admins (name, email, password_hash, role)
VALUES (
  'Administrador Away',
  'admin@away.local',
  'away-demo-admin:7201de55ec312b1b59208448875e96c7334640d65fe0b8bbdfa69dff9bd74bd3467490bb57ab8185982c03165cfb2cf2df3046d52e6c3e185cbb565a4975a3bc',
  'super_admin'
)
ON DUPLICATE KEY UPDATE
  name = VALUES(name),
  password_hash = VALUES(password_hash),
  role = VALUES(role);
