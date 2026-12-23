require('dotenv').config()
const express = require('express')
const connectDB = require('./database/db')
const userRoutes = require('./routes/userRoutes')
const cors = require('cors')

const app = express()

app.use(cors())

connectDB()

app.use(express.json())

app.get("/", (req, res) => {
    res.status(200).send("connected")
})

app.use(userRoutes)

app.listen(3000, () => {
    console.log("server started")
})
