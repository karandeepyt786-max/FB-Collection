const express=require("express")
const app=express()
const cors=require("cors")
const path=require("path")
const fs=require('fs')
const user=require("./Modules/user")
const bcrypt=require("bcrypt")
const jwt=require("jsonwebtoken")
const cookieparser=require("cookie-parser")

// const __dirname = path.resolve();

app.use(express.static(path.join(__dirname, "/Backend/dist")));

app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}));



// res.cookie("loin","log",{maxAge:10*60*60,httpOnly:true,sameSite:"lax"})
// res.send("login suc")

app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(cookieparser())
// app.use("/data",express.static(path.join(__dirname,"public/images")))
app.use(express.static(path.join(__dirname,"dist")))
// D:\Coading\FB NEW\FB new\Backend\public\images\Capture.PNG

const arr=["Home","Orders","About","Services","Contact","Cart","Menu"]
var result=""
var cry=""
const secretKey="secret"

app.get("/", (req, res) => { res.send("hlo")});
// res.sendFile(path.join(__dirname, "/dist/index.html" )); 
app.get("/array",(req,res)=>{
    res.send(arr)
})

app.get("/Signin", (req, res) => { res.sendFile(path.join(__dirname,"dist/index.html"))});
app.get("/CreateAccount", (req, res) => { res.sendFile(path.join(__dirname,"dist/index.html"))});

 app.get("/createaccount",(req,res)=>{
    res.send("createaccount")

 })

  app.post("/createaccount",async(req,res)=>{
    const{Email}=req.body
    const{Password}=req.body
    // console.log("hlo")

 const find=await user.findOne({Email:Email})


 
// console.log("find is ",find)


if(find){
    console.log("find")

const p=await bcrypt.compare(Password,find.Password)
if(p){
    console.log("already exist email password")
}
else{
  const com= await bcrypt.genSalt(10,(err,salt)=>{
    bcrypt.hash(Password,salt,async(err,hash)=>{

await user.create({Email:Email,Password:hash})

    })
 })
}


}
else{
    console.log("not find")
     const com= await bcrypt.genSalt(10,(err,salt)=>{
    bcrypt.hash(Password,salt,async(err,hash)=>{

await user.create({Email:Email,Password:hash})

    })
 })
    
}

 })
 
 app.get("/signin",(req,res)=>{
    const token=req.cookies.token

   if(!token)
   {
    res.send("login")
   }
   else{
    if(token=="logout"){
        res.send("login")
    }
    else{
        res.send("logout")
        
    }
   }
   res.redirect("http://localhost:5173/")
 })


 app.post("/signin",async(req,res)=>{
    
   const{Email2}=req.body
    const{Password2}=req.body
  console.log("body is ",req.body)
 if(req.body.resu=="logout" ){
res.cookie("token","logout")
res.json({message:"chnaged"})
 }
     const find=await user.findOne({Email:Email2})

     if(find){
        console.log("find Email")
        const p=await bcrypt.compare(Password2,find.Password)
        if(p){


            const token=jwt.sign({id:find.id,Email:Email2},secretKey,{expiresIn:"1h"})


            console.log("find password")
            console.log("signin successfull")
res.cookie("token",token,{httpOnly:true,maxAge:100000})
res.json({message:"login"})
        }
        else{
            console.log("password is incorrect")
        }
     }
     else{
        console.log("email password incorrect")
     }

 })

function authenticateToken(req, res, next) {
  const token = req.cookies.token;
  if (!token) return res.sendStatus(401);

  jwt.verify(token, secretKey, (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
}

app.get("/profile", authenticateToken, (req, res) => {
  res.json({ message: "Access granted", user: req.user });
});






 app.get("/getimg",(req,res)=>{
  
    const paths=path.join(__dirname,"public/images")
   fs.readdir(paths,(err,file)=>{
    if(err){
        console.log("error is ",err)
        res.status(500).send("unable to read firectory")
    }
    else{
        res.send(file)
    }
   })})

 app.get("/iconpics",(req,res)=>{
  
    const paths=path.join(__dirname,"public/images/iconpics")
   fs.readdir(paths,(err,file)=>{
    if(err){
        console.log("error is ",err)
        res.status(500).send("unable to read firectory")
    }
    else{
        res.send(file)
    }
   })})




app.listen(5000)