const admintable = require('../Model/Admin_model')
const jwt = require("jsonwebtoken")
const SECRET_KEY = "product-crud"

const adminregister = async (req,res) => {
    const {email,password} = req.body
    try {
        const admindetails = new admintable({
            email,
            password
        })
        await admindetails.save()
        res.status(200).json({message:"Admin registered successfully",details:admindetails})
    } catch (error) {
        console.log(error)
        res.status(400).json({message:"error",error})
    }
}

const adminlogin = async (req,res)=>{
    try {
        const {email,password} = req.body;
        const adminlogin = await admintable.findOne({
            email,password
        })
        console.log("adminlogin",adminlogin)
        if(!adminlogin){
            res.json({success:false,message:"invalid details"})
        }else{
            const token = await jwt.sign(adminlogin.id,SECRET_KEY)
            res.json({success:true,message:"login successfull!!",token})
        }
    } catch (error) {
        console.log(error)
        res.status(400).json({message:"error",error})
    }
}

module.exports = {adminregister,adminlogin}