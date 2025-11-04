const express = require("express")
const app = express()
const PORT = 8000

const userRoute = require(`./routes/user.route`)
const attendanceRoute = require(`./routes/attendance.route`)
const authRoute = require(`./routes/auth.route`)

app.use(`/api/users`, userRoute)
app.use(`/api/attendance  `, attendanceRoute)
app.use(`/api/auth`, authRoute)

app.listen(PORT, () => {
    console.log(`Server of Ticket Sales runs on port ${PORT}`)
})