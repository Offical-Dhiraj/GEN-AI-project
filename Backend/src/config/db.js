const mongoose = require("mongoose");
const { setServers } = require("node:dns/promises")

async function connectToDB() {
  try {
    setServers(["1.1.1.1", "8.8.8.8"])
    if (mongoose.connections[0].readyState === 1) {
      console.log("Already connected to database");
      return;
    }

    await mongoose.connect(process.env.MONGO_URI);

    console.log("Database connected successfully ✅");
  } catch (error) {
    console.log("DB Error:", error);
  }
}

module.exports = connectToDB;