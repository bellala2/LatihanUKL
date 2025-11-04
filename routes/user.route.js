const express = require("express")
const app = express()

app.use(express.json())

const usercontroller = require(`../controllers/user.controller`);
const authController = require(`../controllers/auth.controller`)

app.get("/", authController.authorize, usercontroller.getAllUser)
app.get("/:id", authController.authorize, usercontroller.getUser)
app.post("/", authController.authorize, usercontroller.addUser)
app.put("/:id", authController.authorize, usercontroller.updateUser)

module.exports = app