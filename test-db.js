const mongoose = require('mongoose');
require('dotenv').config();

async function testConnection() {
    try {
        await mongoose.connect(process.env.MONGO_URI, {
            serverSelectionTimeoutMS: 10000
        });

        console.log("MongoDB connection successful!");
        console.log("Database:", mongoose.connection.name);

        await mongoose.disconnect();
        process.exit(0);

    } catch (error) {
        console.log("Connection failed!");
        console.log(error);
        process.exit(1);
    }
}

testConnection();