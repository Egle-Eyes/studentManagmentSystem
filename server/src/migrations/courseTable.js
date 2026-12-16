const db = require("../config/db");
async function courseTable() {
  try {
    await db.query(`
            CREATE TABLE IF NOT EXISTS student_db.courses(
                id INT AUTO_INCREMENT PRIMARY KEY,
                course_name VARCHAR(255) NOT NULL,
                credit_hour INT NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `);

    console.log(" Courses table created sucessfully");
  } catch (error) {
    console.error(error);
  }
}

module.exports = courseTable;
