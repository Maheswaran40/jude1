
const userModel = require("../model/userModel")
const bcrypt = require("bcrypt")

const jwt = require("jsonwebtoken")

const getCookieOptions = () => ({
  httpOnly: true,
  sameSite:"lax",
  path: "/",
  maxAge: 24 * 60 * 60 * 1000,
});

async function addData(req, res) {
    try {

        let hashpass = await bcrypt.hash(req.body.userPass, 10)

        let data = new userModel({
            userName: req.body.userName,
            userEmail: req.body.userEmail,
            userPass: hashpass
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




async function loginFun(req, res) {

    try {
        let { userEmail, userPass } = req.body

        // 1. Find user by email
        let data = await userModel.findOne({ userEmail })

        if (!data) {
            return res.status(401).json({
                success: false,
                error: "Invalid email or password"
            })
        }

        // 2. Compare password
        let passwordMatch = await bcrypt.compare(userPass, data.userPass)

        if (!passwordMatch) {
            return res.status(401).json({
                success: false,
                error: "Invalid email or password"
            })
        }


        const token = jwt.sign(
            { id: data._id },
            process.env.JWT_KEY,
            { expiresIn: "1d" }
        );

        res.cookie("token",token,getCookieOptions())
        console.log("token",token);

        // 3. Login successful
        return res.status(200).json({
            success: true,
            message: "Login successful"
        })
        

    }
    catch (err) {
        console.log("login function error", err.message)

        return res.status(500).json({
            success: false,
            message: err.message
        })
    }
}



async function getData(req, res) {

    try {

        let data = await userModel.find()
        console.log(data);
        res.status(200).json({
            message: "success",
            data: data
        })


    }
    catch (err) {
        console.log("get function error", err.message)

        res.status(400).json({
            message: err.message
        })
    }

}


async function updateUser(req, res) {
    try {

        let data = await userModel.findByIdAndUpdate(req.params.id, req.body, { new: true })
        console.log("user update successfully");
        res.status(200).json({
            message: "success"
        })

    }
    catch (err) {
        console.log("updateUser function error", err.message)

        res.status(400).json({
            message: err.message
        })
    }
}

async function deleteUser(req, res) {
    try {

        let data = await userModel.findByIdAndDelete(req.params.id)
        console.log("user update successfully");
        res.status(200).json({
            message: "success"
        })

    }
    catch (err) {
        console.log("updateUser function error", err.message)

        res.status(400).json({
            message: err.message
        })
    }
}

module.exports = { addData, getData, updateUser, deleteUser, loginFun }
