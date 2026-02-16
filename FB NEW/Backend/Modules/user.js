const mongoose=require("mongoose")

const connection=mongoose.connect("mongodb://localhost:27017/signin")

const userschema=new mongoose.Schema({
    Email:String,
    Password:String
})

module.exports=mongoose.model("user",userschema)