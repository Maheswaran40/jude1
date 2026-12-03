const express = require("express")
const app = express()

const dotenv = require("dotenv")
dotenv.config()


const connectDB =require("./config/db")
connectDB()

app.get("/",(req,res)=>{
    res.status(200).end("express server")
})

app.get("/about",(req,res)=>{
    res.status(200).end("welcome to about page")
})

app.listen(3000,()=>console.log("express server is running"))

