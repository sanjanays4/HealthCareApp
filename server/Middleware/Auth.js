const jwt = require("jsonwebtoken")
const SECRET_KEY = "product-crud"

const authuser = async(req,res,next)=>{
    try {
        const usertoken = await req.header("auth-token")
        if(usertoken){
            const userinfo = await jwt.verify(usertoken,SECRET_KEY)
            req.userid = userinfo.id;
            next();
        }else{
            res.json({success:false,message:"Unauthorized user"})
        }
    } catch (error) {
        console.log(error)
    }
}
module.exports = authuser