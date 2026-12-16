const db = require("../../config/db");

async function createStudent(studentData) {
  const { first_name, last_name, email, age } = studentData;

  const sql = `
        INSERT INTO students
        (first_name, last_name, email, age)
        VALUES (?, ?, ?, ?)
    `;

  const [result] = await db.execute(sql, [first_name, last_name, email, age]);

  return result;
}

module.exports = {
  createStudent,
};

async function getAllStudents() {
  const sql = `
        SELECT
            id,
            first_name,
            last_name,
            email,
            age,
            created_at
        FROM students
    `;

  const [rows] = await db.execute(sql);

  return rows;
}

module.exports = {
  createStudent,
  getAllStudents,
};
