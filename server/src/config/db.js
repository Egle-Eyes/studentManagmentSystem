const mysql = require("mysql2/promise");
require("dotenv").config();

const db = mysql.createPool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  allowPublicKeyRetrieval: true,
  ssl: false,
});

async function testConnection() {
  try {
    const connection = await db.getConnection();

    console.log("🏊  MySQL Connected Successfully");

    connection.release();
  } catch (error) {
    console.error("❌Database Connection Failed");
    console.error(error);
  }
}

testConnection();
module.exports = db;
