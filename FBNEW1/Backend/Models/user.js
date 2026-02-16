const mongoose=require("mongoose")
const connection=mongoose.connect("mongodb://localhost:27017/new")

const user=mongoose.Schema({
    Email:String,
    Password:String,
    Cart:Array
})

module.exports=mongoose.model("user",user)