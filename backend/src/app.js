require('dotenv').config()
const express = require('express')
const connectDB = require('./config/db')
const cookieParser = require('cookie-parser')
const authRoutes = require('./routes/auth.route')
const journalRoutes = require('./routes/journal.route')
const dashboardRoutes = require('./routes/dashboard.route')
const profileRoutes = require('./routes/profile.route')
const cors = require("cors");

connectDB()
const app = express()
app.use(express.json())
app.use(cookieParser())
const path = require("path")
app.set("view engine", "ejs")

app.set("views", path.join(__dirname, "../views")
)
app.use(express.urlencoded({ extended: true }))

app.use(cors({
  origin: [
    "http://localhost:5173",
    "https://fs-sarthak-journal-project.vercel.app"
  ],
  credentials: true
}));

app.use('/api/auth', authRoutes)
app.use('/api/journal', journalRoutes)
app.use('/api/dashboard', dashboardRoutes)
app.use('/api/profile', profileRoutes)


module.exports = app