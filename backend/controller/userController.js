
const userModel = require("../model/userModel")
const bcrypt = require("bcrypt")

async function addData(req, res) {
    try {

        let hashpass = await bcrypt.hash(req.body.userPass,10)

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


async function getData(req,res){

    try{

        let data = await userModel.find()
        console.log(data);
        res.status(200).json({
            message:"success",
            data:data
        })
        

    }
    catch (err){
         console.log("get function error", err.message)

        res.status(400).json({
            message: err.message
        })
    }

}


async function updateUser(req,res){
    try{

        let data = await userModel.findByIdAndUpdate(req.params.id,{new:true})
        console.log("user update successfully");
        res.status(200).json({
            message:"success"
        })
        
    }
    catch(err){
         console.log("updateUser function error", err.message)

        res.status(400).json({
            message: err.message
        })
    }
}

async function deleteUser(req,res){
    try{

        let data = await userModel.findByIdAndDelete(req.params.id)
        console.log("user update successfully");
        res.status(200).json({
            message:"success"
        })
        
    }
    catch(err){
         console.log("updateUser function error", err.message)

        res.status(400).json({
            message: err.message
        })
    }
}

module.exports = {addData,getData,updateUser,deleteUser}
