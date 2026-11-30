// function getData(){
//     let a  = 200
//     console.log("value of a is :",a)
// }

// getData()

// const passData = require("./passData")
// passData.getData()

// console.log("server is running");


const fs = require("fs")

// writeFile , writeFileSync
// readFile , readFileSync
// unLink , unLinkSync


// synchronization  , Asynchronization
// blocking , non-blocking {event-loop acrchitecture}

// function syncData(){
// fs.writeFileSync("user.txt","jude")
// console.log(fs.readFileSync("user.txt","utf-8"));
// fs.unlinkSync("user.txt")
// }
// syncData()



fs.writeFile("user.txt","jude",(err)=>{
    if(err) throw err;
    console.log("file created");
    
})


fs.readFile("user.txt","utf-8",(err,data)=>{
    if(err) throw err;
    console.log(data);
    
})




fs.unlink("user.txt",(err)=>{
    if(err) throw err;
    console.log("file deleted");
    
})
