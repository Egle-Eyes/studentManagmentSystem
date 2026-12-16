const db = require("../config/db");

async function gradeTable() {
  try {
    await db.query(`
            CREATE TABLE IF NOT EXISTS student_db.grades (
                id INT AUTO_INCREMENT PRIMARY KEY,

                student_id INT NOT NULL,

                course_id INT NOT NULL,

                score DECIMAL(5,2),

                grade CHAR(2),

                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

                FOREIGN KEY (student_id)
                    REFERENCES student_db.students(id),

                FOREIGN KEY (course_id)
                    REFERENCES student_db.courses(id)
            )
        `);

    console.log(" Grades table created sucessfully");
  } catch (error) {
    console.error(error);
  }
}

module.exports = gradeTable;
