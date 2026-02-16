const fs=require("fs")
const path=require("path")



const MEG={
    NavNames:
   [ {
        Name:"Home",
        path:"/"
    },
    {
        Name:"About",
        path:"/About"
    },
    {
        Name:"Services",
        path:"/Services"
    },
    {
        Name:"Contact",
        path:"/Contact"
    }
],
MainArrayNames:[
    {
        name:"Grocery"
    },
    {
        name:"Mobile"
    },
    {
        name:"Toys"
    }
    ,
    {
        name:"Clothes"
    }
    ,
    {
        name:"Laptop"
    },
    {
        name:"Shoes"
    },
    {
        name:"Cars"
    },
  
]

}

exports.SendNames=(req,res)=>{
    res.send(MEG)
}


exports.SendNavLogo=(req,res)=>{
    fs.readdir(path.join(__dirname,"../public/Logo"),(err,data)=>{
        res.send(data)
    })
    // res.send("mon   ")
}

exports.SendMainOrderImg=(req,res)=>{
    fs.readdir(path.join(__dirname,"../public/images/HomeNavImages/images/iconpics"),(err,data)=>{
        res.send(data)
    })
    // res.send("mon   ")
}