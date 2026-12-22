const userModel = require("../models/user.model")
const jwt = require("jsonwebtoken")
async function userRegisterController(req,res){

    const {password,name,email}= req.body

    const isExist = await userModel.findOne({
        email:email
    })
    if(isExist){
        return res.status(422).json({
            message:"User already exist with email",
            status:"failed"
        })
    }
    const user = await userModel.create({
        email, password, name 
    })
    const token = jwt.sign({userID:user.id},process.env.JWT_SECRET,{expiresIn:"3d"})
    res.cookies("token",token)
    res.status(201).json({
        user:{
            _id:user._id,
            email:user.email,
            name:user.name
        },
        token
    })
}

module.exports = {
    userRegisterController
}