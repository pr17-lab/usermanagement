const mongoose = require('mongoose')

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.DBCONNECTIONSTRING)
        console.log("database connected")
    } catch (error) {
        console.log("batabase connection failed:", error.message)
        process.exit(1)
    }
}

module.exports = connectDB
