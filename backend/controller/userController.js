
const userModel = require("../model/userModel")

async function addData(req, res) {
    try {
        let data = new userModel({
            userName: req.body.userName,
            userEmail: req.body.userEmail,
            userPass: req.body.userPass
        })

        await data.save()

        res.status(201).json({
            message: "User added successfully",
            data: data
        })
    }
    catch (err) {
        console.log("add function error", err.message)

        res.status(400).json({
            message: err.message
        })
    }
}

module.exports = addData
