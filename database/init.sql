CREATE TABLE IF NOT EXISTS joueurs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    pseudo VARCHAR(50) NOT NULL,
    score INT DEFAULT 0
);

INSERT INTO joueurs (pseudo, score)
VALUES ('test', 0);
