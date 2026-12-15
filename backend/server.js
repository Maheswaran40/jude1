const express = require("express")
const app = express()

const dotenv = require("dotenv")
dotenv.config()

const connectDB =require("./config/db")
connectDB()

const cookieParser = require("cookie-parser");
app.use(cookieParser());

const cors = require("cors")
app.use(cors({ origin: "http://localhost:5173",
    credentials: true}))

app.use(express.json())

const userRoutes =require("./routes/userRoutes")
app.use("/api",userRoutes)

app.get("/",(req,res)=>{
    res.status(200).end("express server")
})

app.listen(3000,()=>console.log("express server is running"))

