const db = require("../config/db");

async function stuTable() {
  try {
    await db.query(`
            CREATE TABLE IF NOT EXISTS student_db.students (
                id INT AUTO_INCREMENT PRIMARY KEY,
                first_name VARCHAR(100) NOT NULL,
                last_name VARCHAR(100) NOT NULL,
                email VARCHAR(255) UNIQUE NOT NULL,
                age INT,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `);

    console.log(" Students table created successfully");
  } catch (error) {
    console.error("Student table creation failed");
    console.error(error);
  }
}

module.exports = stuTable;
