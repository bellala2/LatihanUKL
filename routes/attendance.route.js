const express = require("express")
const app = express()

app.use(express.json())

const attendancecontroller = require(`../controllers/attendance.controller`);
const authcontroller = require(`../controllers/auth.controller`)

app.get("/", authcontroller.authorize, attendancecontroller.getAllAttendance)
app.get("/summary/:id", authcontroller.authorize, attendancecontroller.getSummary)
app.get("/:id", authcontroller.authorize, attendancecontroller.getAttendances)
app.get("/history/:id", authcontroller.authorize, attendancecontroller.getHistory)
app.post("/", authcontroller.authorize, attendancecontroller.addAttendance)
app.post("/analysis", authcontroller.authorize, attendancecontroller.getAnalysis)

module.exports = app