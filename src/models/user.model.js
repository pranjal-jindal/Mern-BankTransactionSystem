const mongoose = require("mongoose")
const bcrypt = require("bcryptjs")
const userSchema = new mongoose.Schema({
    email:{
        type:String,
        required:[true,"Email are required to create an account"],
        trim:true,
        lowercase:true,
        match:[/^[^\s@]+@[^\s@]+\.[^\s@]+$/,'invalid Email Address'],
        unique:[true,"Email already exist"]
    },
    name:{
        type:String,
        required:[true,"Name is required for creating an account"]
    },
    password:{
        type:String,
        required:[true,"password is required for creating an account"],
        minlength:[6,"password should be contain more than 6 char"],
        select:false
    }
},{
    timestamps:true,
})

userSchema.pre("save",async function(next){
    if(!this.isModified("password")){
        return(next)
    }
    const hash = await bcrypt.hash(this.password,10)
    this.password = hash

    return(next)
})

userSchema.methods.comparePassword = async function(password){
    return await bcrypt.compare(password,this.password)

}

const userModel = mongoose.model("user",userSchema)

module.exports = userModel