require('dotenv').config();
const app = require("./src/app.js");
const connectDB = require("./src/db/db.js");


async function startServer() {
    try {
        await connectDB();
        app.listen(3000, () => {
            console.log("Server is running on http://localhost:3000");
            console.log("Connected to MongoDB successfully");
        });
    } catch (error) {
        console.error("Error starting server:", error);
    }
}

startServer();
