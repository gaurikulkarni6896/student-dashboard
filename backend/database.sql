CREATE DATABASE student_dashboard;

USE student_dashboard;

CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100),
  email VARCHAR(100) UNIQUE,
  password VARCHAR(255),
  role ENUM('student','mentor') DEFAULT 'student'
);

INSERT INTO users(name,email,password,role)
VALUES('Demo User','demo@gmail.com','$2a$10$0nQDf6T3gVnY3X5N6JQ4UOXAxjv5vI5wO7xjS7Sgq5kZs3U7M9y7K','student');