// backend/db.js
const mariadb = require('mariadb');

// Crée un pool de connexions pour MariaDB
const pool = mariadb.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  connectionLimit: 5,
  port : 3306,
  acquireTimeout: 20000,
  connectTimeout: 20000
});

// Fonction utilitaire pour récupérer une connexion
async function getConnection() {
  let conn;
  try {
    conn = await pool.getConnection();
    return conn;
  } catch (err) {
    console.error("Erreur connexion DB :", err);
    throw err;
  }
}

module.exports = {
  pool,
  getConnection
};
