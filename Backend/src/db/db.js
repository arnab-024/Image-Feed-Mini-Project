const mongoose = require('mongoose');
const dns = require('dns');
dns.setServers(["8.8.8.8", "1.1.1.1"]);

async function connectDB() {
    try {
        await mongoose.connect(process.env.MONGODB_URL);
    } catch (error) {
        console.error("Error connecting to MongoDB:", error);
    }
}
module.exports = connectDB;