const express = require("express")
const app = express()

app.use(express.json())

const authcontroller = require(`../controllers/auth.controller`);

// Endpoint login
app.post("/login", authcontroller.authenticate)

module.exports = app
