const mongoose = require("mongoose");
require("dotenv").config();

async function connectDB(){
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("connected to db");
    } catch (error) {
        console.error("Database connection error:", error);
        process.exit(1);
    }
}

module.exports = connectDB;