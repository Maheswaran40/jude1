const express = require("express")
const userRoutes = express.Router()
const {addData,getData,updateUser,deleteUser} = require("../controller/userController")

userRoutes.post("/adduser",addData)
userRoutes.get("/getuser",getData)
userRoutes.put("/updateuser/:id",updateUser)
userRoutes.delete("/deleteuser/:id",deleteUser)

module.exports = userRoutes