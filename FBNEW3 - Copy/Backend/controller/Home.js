// exports.Home=(req,res)=>{
//     // res.send({msg:"hlo"})
//     res.send("hlo")
// }

exports.Home=(/.*/,(req,res)=>{
    res.sendFile("../Backend/dist/index.html")
})