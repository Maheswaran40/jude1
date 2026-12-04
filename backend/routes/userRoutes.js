const express = require("express")
const userRoutes = express.Router()
const addData = require("../controller/userController")

userRoutes.post("/adduser",addData)

module.exports = userRoutes