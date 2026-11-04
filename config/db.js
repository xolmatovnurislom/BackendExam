const mongoose = require("mongoose")
async function connectDB() {
    try {
        await mongoose.connect(process.env.CONNECT_DB)
        console.log("Database connected!");
    } catch (error) {
        console.log("Database connection failed! " + error);
        process.exit(1)
    }
}

module.exports = connectDB