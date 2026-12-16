const db = require("../../config/db");

const studentRepository = require("./student.repository");

async function testRepository() {
  try {
    const student = {
      first_name: "Edmealem",
      last_name: "Gashaw",
      email: `student${Date.now()}@example.com`,
      age: 25,
    };

    const result = await studentRepository.createStudent(student);

    console.log("Student created with ID:", result.insertId);

    const students = await studentRepository.getAllStudents();

    console.log("Students:", students);
  } catch (error) {
    console.error("Repository test failed:", error);
  } finally {
    await db.end();
  }
}

testRepository();
