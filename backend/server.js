const express = require("express")
const app = express()

const dotenv = require("dotenv")
dotenv.config()

const connectDB =require("./config/db")
connectDB()

const cookieParser = require("cookie-parser");
app.use(cookieParser());

const cors = require("cors")
app.use(cors({ origin: "https://judeacademy.vercel.app/",
    credentials: true}))

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

const userRoutes =require("./routes/userRoutes")
app.use("/api",userRoutes)

const productRouter = require("./routes/productRoutes")
app.use("/api",productRouter)

app.get("/",(req,res)=>{
    res.status(200).end("express server")
})

app.listen(3000,()=>console.log("express server is running"))

