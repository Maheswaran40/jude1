const mongoose = require("mongoose")

const userSchema = mongoose.Schema({
    userName:{type:String , require:true},
    userEmail:{type:String,require:true,unique:true},
    userPass:{type:String,require:true}
})

const userModel = mongoose.model("judeUser",userSchema)
module.exports = userModel

