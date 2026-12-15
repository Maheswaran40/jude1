const jwt = require("jsonwebtoken");
const { mongoosePopulatedDocumentMarker } = require("mongoose");

const auth = (req,res,next)=>{
    const token = req.cookies.token
    
       if (!token) {
        return res.status(401).json({
            success: false,
            message: "Please login first"
        });
    }


    try{
         const decoded = jwt.verify(
            token,
            process.env.JWT_KEY
        );

        req.data = decoded;

        next();
        console.log("middleware");
        

    }
    catch(err){
         return res.status(401).json({
            success: false,
            message: "Invalid or expired token"
        });
    }


}
module.exports = auth