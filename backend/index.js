// const http = require("http")

// const app = http.createServer((req,res)=>{
//         res.statusCode = 404
//         res.end("<h1>Server is running</h1>")
// })

// app.listen(3000,()=> console.log("Server is running http://localhost:3000"))



const http = require("http")
const fs = require("fs")

const url = require("url")
const queryString = require("querystring")

const app = http.createServer((req, res) => {
    if (req.url == "/") {
        fs.readFile("./pages/Home.html", "utf-8", (err, data) => {
            if (err) throw err;
            res.statusCode = 200
            res.end(data)
        })

    }

    else if (req.url == "/about") {
        fs.readFile("./pages/About.html", "utf-8", (err, data) => {
            if (err) throw err;
            res.statusCode = 200
            res.end(data)
        })
    }

    else if (req.url == "/contact") {
        fs.readFile("./pages/Contact.html", "utf-8", (err, data) => {
            if (err) throw err;
            res.statusCode = 200
            res.end(data)
        })
    }
    else if(req.method == "GET" && req.url.startsWith("/save")){

        let URLdata = url.parse(req.url)
        // console.log(URLdata.query);
        let parsedData = queryString.parse(URLdata.query)
        console.log(parsedData.username);

        let username = parsedData.username
        let age = parsedData.age

        fs.appendFile("userdata.txt",`${username}, ${age} \n`,(err)=>{
            if (err) throw err;
            console.log("data saved");
            
        })
        
        res.statusCode =200
        res.end("save")
    }
    else {
        res.statusCode = 404
        res.end("page not found")
    }
})

app.listen(3000, () => console.log("server is running"))