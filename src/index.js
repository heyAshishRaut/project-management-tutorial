import dotenv from 'dotenv'
import express from 'express'
import cors from 'cors'
import cookieParser from "cookie-parser"

import connectDB from "./db/index.js"
import healthCheckRouter from './routes/healthcheck.routes.js'
import authRouter from "./routes/auth.routes.js"

connectDB()
    .then(() => console.log("Connected"))
    .catch(err => console.log("MongoDB connection error:", err))

const app = express()

app.use(express.json( { limit: '16kb' } ))
app.use(cookieParser())
app.use(cors( {
    origin: 'http://localhost:3000',
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
} ))
app.use(express.static('public'))

app.use("/api/v1/healthcheck", healthCheckRouter)
app.use("/api/v1/auth", authRouter)

dotenv.config()

const PORT = 3000

app.get("/", (req, res) => {
    res.status(200).json({
        status: "success",
        message: "Welcome",
    })
})

app.listen(PORT, () => {
    console.log(`Listening on port -  http://localhost:${PORT}`)
})

/*
Response
- status code
- data
- message

Error
- status code
- data
- message
*/