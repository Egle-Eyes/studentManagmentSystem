require("dotenv").config();

const app = require("./src/app");

const stuTable = require("./src/migrations/studentTable");
const courseTable = require("./src/migrations/courseTable");
const gradeTable = require("./src/migrations/gradeTable");

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    await stuTable();
    await courseTable();
    await gradeTable();
    app.listen(PORT, () => {
      console.log(`🖥️   Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("❌ Server startup failed");
    console.error(error);

    process.exitCode = 1;
  }
}

startServer();
