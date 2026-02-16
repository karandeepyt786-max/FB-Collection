const express=require("express")
const app=express()
const cors=require("cors")
const user=require("./Models/user")

app.use(express.json())
app.use(cors())

app.get("/",(req,res)=>{
    res.send("helllo")
})
app.get("/CreateAccount",(req,res)=>{
    res.send("create account")
})


app.post("/CreateAccount",async(req,res)=>{
    console.log('body is ',req.body)
    const{Email1}=req.body
   const{Password1}=req.body    
   const{dba}=req.body
   console.log(`Email is ${Email1} Password is ${Password1}`)
   const find=await user.findOne({Email:Email1,Password:Password1})
   //using findOne for finding
   if(!find){
       const p=await user.create({
    Email:Email1,
    Password:Password1,
    Cart:dba
   })

   console.log("not exist")
   }

   
})


app.get("/displaydata",(req,res)=>{
    res.send("display")

    
})

app.get("/Signin",(req,res)=>{
    res.send("signin")
})


app.post("/Signin",async(req,res)=>{

    const {Email2}=req.body
    const {Password2}=req.body
    console.log("req of sign ",req.body)
    console.log(`Email2 is ${Email2} Password2 is ${Password2}`)

    const f=await user.findOne({Email:Email2,Password:Password2})

    if(f){
        console.log("find in signin")
    }
    else{
        console.log("not find in signin")
    }
})


app.listen(5000)